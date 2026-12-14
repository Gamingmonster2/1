/** @type {import('next').NextConfig} */
const repo = '1';
const isGhPages = process.env.GITHUB_PAGES === 'true';

const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
  basePath: isGhPages ? `/${repo}` : '',
  assetPrefix: isGhPages ? `/${repo}/` : '',
  env: {
    NEXT_PUBLIC_BASE_PATH: isGhPages ? `/${repo}` : '',
  },
};
export default nextConfig;
