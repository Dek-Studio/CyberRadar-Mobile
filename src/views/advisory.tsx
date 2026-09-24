import { AdvisoryData } from "../interfaces";

export function AdvisoryView({ advisory_data }: { advisory_data: AdvisoryData | null }) {

    if (!advisory_data) {
        return (
            <>
            <h1>Advisory not found</h1>
            </>
        );
    }
    else {
        return (
            <>
            <h1>{advisory_data.title}</h1>
            <p>{advisory_data.lead}</p>
            <p>{advisory_data.description}</p>
            <p>Published on: {advisory_data.publication_date}</p>
            </>
        );
    }
}