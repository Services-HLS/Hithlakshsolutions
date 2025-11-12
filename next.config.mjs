// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   // For Static Export
//   //  output: 'export',
//   trailingSlash: true,
//   images: {
//     unoptimized: true,
//   },


// };

// export default nextConfig;

const nextConfig = {
  output: 'export',  // Required for static export
  trailingSlash: true, // Generates /about/index.html instead of /about.html
  images: {
    unoptimized: true, // Required for static export
  },

};

export default nextConfig;
