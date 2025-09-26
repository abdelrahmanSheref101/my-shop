interface PageProps {
        searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}
async function page({ searchParams }: PageProps) {
        const params = await searchParams;
        const query = params.query;

        return <div>Searching this query {query}</div>;
}

export default page;
