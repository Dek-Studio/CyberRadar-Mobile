import { AdvisoryData } from "../interfaces.ts";
import { Advisory } from "../elements/advisory.tsx";

export function AdvisoriesView( { advisories }: { advisories: AdvisoryData[] } ) {
    return (
        <>
        {
            advisories.map((advisory, index) => (
                <Advisory key={index} advisory={advisory} />
            ))
        }
        </>
    );
}
