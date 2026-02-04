const WFU_TEMPLATE = (data) => {
  const { name, providerName } = data

  const fixOrderTemplate = {
    key: 'Fix Order',
    title: `Konfirmasi Pemesanan ${providerName} Kakak Sudah Kami Terima - Seakun.id`,
    value: `Hai Kak ${name},

Terima kasih telah mengkonfirmasi pemesanan paket *${providerName}* di Seakun.id.
Saat ini, member grup untuk paket tersebut belum penuh dan belum tersedia slot kosong.

Kami akan menghubungi Kakak kembali segera setelah member grupnya terisi penuh, ya.

Terima kasih atas kesabarannya 😊

Salam hangat,  
Tim Seakun.id`
  }

  const preOrderReminder = {
    key: 'WFU 2 & 3',
    title: `Mohon Konfirmasi Pre Order Paket ${providerName} Kakak - Seakun.id`,
    value: `Hai Kak ${name},

Kakak belum menyelesaikan konfirmasi untuk Pre Order paket *${providerName}* di Seakun.id.

Apakah Kakak masih berminat untuk melanjutkan?  
Mohon bantuannya untuk memberikan konfirmasi melalui aplikasi Seakun agar kami bisa proses pesanan Kakak lebih lanjut.

Jika ada pertanyaan, jangan ragu menghubungi kami melalui Aplikasi Seakun ya, Kak.

Terima kasih!  
Tim Seakun.id`
  }

  const orderCancelled = {
    key: 'Cancel',
    title: `Pemesanan ${providerName} Kakak Kami Batalkan - Seakun.id`,
    value: `Hai Kak ${name},

Karena belum ada konfirmasi dari Kakak hingga saat ini, dengan berat hati kami batalkan pemesanan paket *${providerName}* Kakak.

Jika Kakak masih berminat di kemudian hari, silakan mendaftar ulang kapan saja melalui Seakun.id 😊

Terima kasih atas perhatian dan pengertian Kakak.

Salam hangat,  
Tim Seakun.id
`
  }

  return {
    fixOrderTemplate,
    preOrderReminder,
    orderCancelled
  }
}

const REGISTERED_TEMPLATE = (data) => {
  const { name, providerName } = data

  const registeredReminder = {
    key: 'Reminder 2 & 3',
    title: `Apakah Kakak Masih Ingin Melanjutkan Registrasi Paket ${providerName}? - Seakun.id`,
    value: `Hai Kak ${name},

Kami belum menerima konfirmasi lanjutan untuk registrasi paket *${providerName}* dari Kakak.

Jika Kakak masih ingin melanjutkan, mohon untuk segera melakukan pembayaran agar kami bisa proses pemesanan Kakak lebih lanjut.

Terima kasih banyak atas perhatian dan waktunya 😊

Salam hangat,  
Tim Seakun.id`
  }

  const orderCancelled = {
    key: 'Cancel',
    title: `Pemesanan ${providerName} Kakak Kami Batalkan - Seakun.id`,
    value: `Hai Kak ${name},

Karena belum ada konfirmasi lebih lanjut, kami batalkan pemesanan Kakak untuk paket *${providerName}*.

Kalau Kakak kembali berminat, bisa langsung mendaftar ulang kapan saja melalui Seakun.id, ya.

Terima kasih atas perhatian dan pengertiannya.

Salam hangat,  
Tim Seakun.id`
  }
  return {
    registeredReminder,
    orderCancelled
  }
}

const EXPIRED_TEMPLATE = (data) => {
  const { name, providerName, paymentLink } = data
  const expiredGeneral = {
    key: 'Expired Reguler - General',
    title: `Hari Ini Batas Pembayaran Langganan ${providerName} Kakak - Seakun.id`,
    value: `Hai Kak ${name},

Kami ingin memastikan, apakah Kakak masih ingin melanjutkan langganan *${providerName}* melalui Seakun.id?

Mohon segera lakukan pembayaran karena sudah melewati tanggal jatuh tempo dan *hari ini adalah batas terakhir pembayaran* agar layanan tetap bisa digunakan.  

Pembayaran dapat dilakukan melalui: 
- *Aplikasi Seakun* _(bebas biaya notif)_ 
- Atau melalui link berikut: 
${paymentLink}

Terima kasih atas perhatian dan kerjasamanya 🙏🏻  
Salam hangat, 
Tim Seakun.id`
  }
  const expiredChatGPT = {
    key: 'Expired - ChatGPT',
    title: 'Hari Ini Batas Akhir Pembayaran Perpanjangan ChatGPT Plus - Seakun.id',
    value: `Hai Kak ${name},

Kami ingin memastikan, apakah Kakak mengalami kendala dalam proses pembayaran perpanjangan ChatGPT Plus melalui Seakun.id?

Mohon segera lakukan pembayaran karena sudah melewati tanggal jatuh tempo dan *hari ini adalah batas terakhir pembayaran* agar layanan tetap bisa digunakan.

Pembayaran dapat dilakukan melalui: 
- *Aplikasi Seakun* _(bebas biaya notif)_ 
- Atau melalui link berikut: 
${paymentLink}

Terima kasih atas perhatian dan kerjasamanya 🙏🏻
Salam hangat,  
Tim Seakun.id`
  }
  const expiredCanva = {
    key: 'Expired - Canva',
    title: 'Penting! Hari Ini Batas Pembayaran Canva - Simpan Desain Kakak Sekarang - Seakun.id',
    value: `Hai Kak ${name},

Apakah Kakak masih ingin melanjutkan langganan Canva melalui Seakun.id?

Mohon segera lakukan pembayaran karena sudah melewati tanggal jatuh tempo dan *hari ini adalah batas terakhir pembayaran* agar layanan tetap bisa digunakan.  

Pembayaran dapat dilakukan melalui: 
- *Aplikasi Seakun* _(bebas biaya notif)_ 
- Atau melalui link berikut: 
${paymentLink}

Jika Kakak tidak melanjutkan, mohon *segera simpan desain premium dalam bentuk template* dan salin link template ke akun personal.
Setelah akun dikeluarkan dari grup, desain premium *tidak dapat diakses kembali*.

Kami tunggu konfirmasi dan pembayaran maksimal pukul *21.00 WIB* hari ini.

Terima kasih atas perhatian dan kerjasamanya 🙏🏻 
Salam hangat, 
Tim Seakun.id`
  }

  const expiredHostGeneral = {
    key: 'Expired Host - General',
    title: `Mohon Konfirmasi Status Pembayaran ${providerName} Kakak - Seakun.id`,
    value: `Hai Kak ${name},

Apakah pembayaran untuk *${providerName}* Kakak sudah berhasil terproses?

Jika sudah, mohon unggah bukti transaksinya melalui *aplikasi Seakun* agar kami dapat memproses pengembalian dana sesuai prosedur.

Terima kasih atas perhatian dan kerjasamanya 🙏🏻

Salam hangat,  
Tim Seakun.id
`
  }
  const expiredHostNetflix = {
    key: 'Expired Host Netflix',
    title: 'Mohon Siapkan Saldo - Pembayaran Netflix Kakak Gagal - Seakun.id',
    value: `Hai Kak ${name},

Kami informasikan bahwa akun Netflix Kakak saat ini sedang dalam status "on hold" karena kegagalan pembayaran otomatis.

Mohon segera siapkan saldo sebesar Rp186.000 di metode pembayaran yang terhubung ke akun Netflix Kakak.  
Jika muncul notifikasi “Retry Payment” di akun Netflix, silakan diklik agar sistem dapat mencoba mendebet ulang secara otomatis.

Jika pembayaran berhasil terproses, mohon sertakan bukti terdebetnya kepada kami melalui *aplikasi Seakun* agar dapat kami teruskan prosesnya.

Terima kasih atas kerjasamanya 🙏🏻

Salam hangat,  
Tim Seakun.id
`
  }
  const expiredHostSPotify = {
    key: 'Expired Host Spotify',
    title: 'Mohon Siapkan Saldo - Pembayaran Spotify Kakak Gagal - Seakun.id',
    value: `Hai Kak ${name},

Kami cek saat ini akun Spotify Kakak masih berstatus *“Pembayaran Gagal”*.

Mohon siapkan saldo di metode pembayaran Kakak agar sistem Spotify bisa melakukan auto-debet kembali.  
Jika pembayaran berhasil, mohon kabari kami melalui *aplikasi Seakun*.

Terima kasih banyak 🙏🏻

Salam hangat,  
Tim Seakun.id
`

  }
  const orderTerminated = {
    key: 'Expired - Terminated',
    title: `Pemesanan ${providerName} Kakak Kami Batalkan - Seakun.id`,
    value: `Hai Kak ${name},

Sayang sekali kaka tidak melanjutkan langganan *${providerName}* di Seakun.id, akun kakak saat ini telah kami keluarkan dari grup.

Jika kedepannya kakak ingin berlangganan kembali, silahkan melakukan pendaftaran ulang melalui website kami ya.

Kami juga sangat menghargai masukan dari kakak. Mohon bantu isi form feedback berikut:
👉 https://forms.gle/Ys1G8z2kPBquNnJa7

Mohon maaf apabila selama menggunakan layanan kami terdapat hal yang kurang berkenan. Kritik dan saran kakak akan sangat membantu kami menjadi lebih baik kedepannya 🙏🏻

Sampai jumpa lagi 😊
Salam hangat,
Tim Seakun.id
`
  }
  return {
    expiredChatGPT,
    expiredCanva,
    expiredGeneral,
    expiredHostGeneral,
    expiredHostNetflix,
    expiredHostSPotify,
    orderTerminated
  }
}

export { WFU_TEMPLATE, REGISTERED_TEMPLATE, EXPIRED_TEMPLATE }
