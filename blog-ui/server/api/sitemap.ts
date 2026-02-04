import moment from "moment";
import fsDriver from "unstorage/drivers/fs";
import { createStorage } from "unstorage";
import { defineEventHandler, send } from "h3";
import type { IResponse } from "~/interface/response";
import type { ISitemap } from "~/interface/sitemap";

const storage = createStorage({
  driver: fsDriver({ base: ".nitro/storage" }),
});

const config = useRuntimeConfig();
const CACHE_KEY = "sitemap_cache";
const CACHE_TIMESTAMP_KEY = "sitemap_last_updated";

export default defineEventHandler(async (event) => {
  try {
    // Retrieve the last cache update time
    const lastUpdatedTimestamp =
      await storage.getItem<number>(CACHE_TIMESTAMP_KEY);
    const lastUpdated = lastUpdatedTimestamp
      ? moment(lastUpdatedTimestamp)
      : null;

    const nowUTC = moment.utc();
    const nowWIB = nowUTC.add(7, "hours");

    // Set the sitemap update time to 18:00 WIB daily
    const updateTimeWIB = nowWIB
      .clone()
      .startOf("day")
      .hour(19)
      .minute(0)
      .second(0);

    if (lastUpdatedTimestamp && lastUpdated !== null) {
      const isSameDay = lastUpdated.isSame(nowWIB, "day");
      const isAfterUpdateTime = nowWIB.isAfter(updateTimeWIB);

      if (isSameDay) {
        if (isAfterUpdateTime && lastUpdated.isAfter(updateTimeWIB)) {
          return await storage.getItem(CACHE_KEY);
        }
        if (!isAfterUpdateTime) {
          return await storage.getItem(CACHE_KEY);
        }
      } else {
        if (!isAfterUpdateTime) {
          return await storage.getItem(CACHE_KEY);
        }
      }
    }

    // Fetch from API if cache needs updating
    const apiResponse = await fetch(
      `${config.public.apiMaster}/customer/blog/permalinks`
    );
    if (!apiResponse.ok) {
      throw new Error(`API request failed with status ${apiResponse.status}`);
    }
    const posts: IResponse<ISitemap[]> = await apiResponse.json();

    const sitemapUrls = posts.data.map((item: ISitemap) => ({
      url: `/detail/${item.permalink}`,
      lastmod: moment.unix(item.publishedAt).format("YYYY-MM-DD"),
    }));

    // Save data to cache
    await storage.setItem(CACHE_KEY, sitemapUrls);
    await storage.setItem(CACHE_TIMESTAMP_KEY, nowWIB.valueOf());

    return sitemapUrls;
  } catch (error) {
    console.error("Error generating sitemap:", error);
    return send(event, { error: "Failed to fetch sitemap" });
  }
});
