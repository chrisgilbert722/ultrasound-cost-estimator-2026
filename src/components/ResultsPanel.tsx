import { UltrasoundResult } from '../logic/ultrasoundCalculations';
interface Props { result: UltrasoundResult; }
export default function ResultsPanel({ result }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    return (<div className="results-panel"><h2>Estimated Ultrasound Cost</h2>
        <div className="hero-number">{fmt(result.totalCostLow)} &ndash; {fmt(result.totalCostHigh)}</div>
        <div className="hero-label">Estimated total out-of-pocket range</div>
        <div className="secondary-results">
            <div className="secondary-stat"><div className="stat-value">{fmt(result.baseImagingFeeLow)}</div><div className="stat-label">Imaging Fee Low</div></div>
            <div className="secondary-stat"><div className="stat-value">{fmt(result.avgTotalCost)}</div><div className="stat-label">Midpoint Estimate</div></div>
            <div className="secondary-stat"><div className="stat-value">{fmt(result.baseImagingFeeHigh)}</div><div className="stat-label">Imaging Fee High</div></div>
        </div>
        <p style={{ fontSize: '0.7rem', opacity: 0.75, marginTop: 'var(--space-4)' }}>Informational estimate only &mdash; not medical or financial advice.</p>
    </div>);
}
