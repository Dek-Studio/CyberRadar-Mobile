import { AdvisoryData } from "../interfaces.ts";
import { formatDateTime } from "../utils/format_date.ts";

export function Advisory( { advisory }: { advisory: AdvisoryData } ) {
    return (
        <>
        <p>{formatDateTime(advisory.publication_date)}</p>
        <h2>{advisory.title}</h2>
        <p>{advisory.lead}</p>
        </>
    );
}