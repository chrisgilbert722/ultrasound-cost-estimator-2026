import { UltrasoundResult, UltrasoundInput } from '../logic/ultrasoundCalculations';
interface Props { result: UltrasoundResult; inputs: UltrasoundInput; }
export default function BreakdownTable({ result, inputs }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const typeLabels: Record<string, string> = { abdominal: 'Abdominal', pregnancy: 'Pregnancy / OB', vascular: 'Vascular / Doppler', other: 'Other' };
    const facLabels: Record<string, string> = { hospital: 'Hospital-Based', imaging_center: 'Independent Imaging Center', clinic: 'Clinic / Doctor\'s Office' };
    const geoLabels: Record<string, string> = { low: 'Low Cost Area', average: 'Average', high: 'High Cost Area' };
    const insLabels: Record<string, string> = { insured: 'Insured', uninsured: 'Uninsured / Self-Pay', high_deductible: 'High Deductible' };
    return (<div className="card"><h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Estimate Breakdown</h2>
        <table><thead><tr><th>Factor</th><th style={{ textAlign: 'right' }}>Value</th></tr></thead><tbody>
        <tr><td>Ultrasound Type</td><td style={{ textAlign: 'right' }}>{typeLabels[inputs.ultrasoundType]}</td></tr>
        <tr><td>Facility Type</td><td style={{ textAlign: 'right' }}>{facLabels[inputs.facilityType]}</td></tr>
        <tr><td>Geographic Tier</td><td style={{ textAlign: 'right' }}>{geoLabels[inputs.geoCostTier]}</td></tr>
        <tr><td>Insurance Status</td><td style={{ textAlign: 'right' }}>{insLabels[inputs.insuranceStatus]}</td></tr>
        <tr style={{ borderTop: '2px solid var(--color-border)' }}><td>Base Imaging Fee</td><td style={{ textAlign: 'right' }}>{fmt(result.baseImagingFeeLow)} &ndash; {fmt(result.baseImagingFeeHigh)}</td></tr>
        <tr><td>Facility Surcharge</td><td style={{ textAlign: 'right' }}>{fmt(result.facilitySurchargeLow)} &ndash; {fmt(result.facilitySurchargeHigh)}</td></tr>
        <tr><td>Professional Interpretation</td><td style={{ textAlign: 'right' }}>{fmt(result.interpretationFeeLow)} &ndash; {fmt(result.interpretationFeeHigh)}</td></tr>
        <tr style={{ fontWeight: 700, fontSize: '1.1rem' }}><td>Total Cost Range</td><td style={{ textAlign: 'right' }}>{fmt(result.totalCostLow)} &ndash; {fmt(result.totalCostHigh)}</td></tr>
        </tbody></table></div>);
}
