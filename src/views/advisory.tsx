import { AdvisoryData } from "../interfaces";

export function AdvisoryView({ advisory_data, go_back }: { advisory_data: AdvisoryData | null, go_back: () => void }) {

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
            <button onClick={go_back}>BACK</button>
            <h1>{advisory_data.title}</h1>
            <p>{advisory_data.lead}</p>
            <p>{advisory_data.description}</p>
            <p>Published on: {advisory_data.publication_date}</p>
            </>
        );
    }
}