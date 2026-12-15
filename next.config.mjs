/** @type {import('next').NextConfig} */
const nextConfig = {
    transpilePackages: ["react-globe.gl", "three", "three-globe"],
    async redirects() {
        return [{ source: "/life", destination: "/", permanent: true }];
    },
};

export default nextConfig;
