import { UltrasoundInput } from '../logic/ultrasoundCalculations';
interface Props { inputs: UltrasoundInput; setInputs: (v: UltrasoundInput) => void; }
export default function InputCard({ inputs, setInputs }: Props) {
    const u = (field: string, value: string) => setInputs({ ...inputs, [field]: value });
    return (<div className="card"><h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Adjust Your Estimate</h2>
        <div className="input-grid">
            <div className="input-group"><label>Ultrasound Type</label><select value={inputs.ultrasoundType} onChange={e => u('ultrasoundType', e.target.value)}><option value="abdominal">Abdominal</option><option value="pregnancy">Pregnancy / OB</option><option value="vascular">Vascular / Doppler</option><option value="other">Other</option></select></div>
            <div className="input-group"><label>Facility Type</label><select value={inputs.facilityType} onChange={e => u('facilityType', e.target.value)}><option value="clinic">Clinic / Doctor's Office</option><option value="imaging_center">Independent Imaging Center</option><option value="hospital">Hospital-Based</option></select></div>
            <div className="input-group"><label>Geographic Cost Tier</label><select value={inputs.geoCostTier} onChange={e => u('geoCostTier', e.target.value)}><option value="low">Low Cost Area</option><option value="average">Average</option><option value="high">High Cost Area</option></select></div>
            <div className="input-group"><label>Insurance Status</label><select value={inputs.insuranceStatus} onChange={e => u('insuranceStatus', e.target.value)}><option value="insured">Insured</option><option value="uninsured">Uninsured / Self-Pay</option><option value="high_deductible">High Deductible Plan</option></select></div>
        </div></div>);
}
