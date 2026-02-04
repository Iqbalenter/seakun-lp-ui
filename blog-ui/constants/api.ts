export const API_MASTER_URL = (path: string) => {
  const config: any = useRuntimeConfig();
  const endpoint: string = config.public.apiMaster;
  return endpoint + path;
};
export const API_AUTH_URL = (path: string) => {
  const config: any = useRuntimeConfig();
  const endpoint: string = config.public.apiAuth;
  return endpoint + path;
};
export const API_BASE_URL = (path: string) => {
  const config: any = useRuntimeConfig();
  const endpoint: string = config.public.siteUrl;
  return endpoint + path;
};