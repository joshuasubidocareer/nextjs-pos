import { createClient } from "@/lib/supabase/server";

export default async function DatabaseTestPage() {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from("tbl_products")
        .select("id")
        .limit(1);

    if (error) {
        return (
            <div className="p-8">
                <h1 className="text-xl font-bold text-red-500">
                    Database connection failed
                </h1>
                <p>{error.message}</p>
            </div>
        );
    }

    return (
        <div className="p-8">
            <h1 className="text-xl font-bold text-green-600">
                Supabase connected successfully!
            </h1>

            <p>Products table is accessible.</p>

            <pre className="mt-4">
                {JSON.stringify(data, null, 2)}
            </pre>
        </div>
    );
}
