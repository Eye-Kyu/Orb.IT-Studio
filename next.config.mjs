/** @type {import('next').NextConfig} */
const nextConfig = {
    transpilePackages: ['@radix-ui/themes'],
    // app/icon, app/apple-icon and app/opengraph-image read these fonts from
    // disk at runtime via process.cwd(), which file tracing can't see. Without
    // this they're missing from the serverless bundle and the routes return 500.
    outputFileTracingIncludes: {
        '/**/*': ['./app/fonts/Outfit_Complete/Fonts/OTF/Outfit-{Bold,Regular}.otf'],
    },
};

export default nextConfig;
