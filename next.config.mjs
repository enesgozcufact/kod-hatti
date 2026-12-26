const nextConfig = {
  output: 'export',                              // siteyi hazır HTML dosyalarına çevirir
  trailingSlash: true,                           // /ders/rest/ biçiminde adres
  basePath: process.env.SITE_YOLU || '',         // GitHub Pages'te /kod-hatti olur
};

export default nextConfig;
