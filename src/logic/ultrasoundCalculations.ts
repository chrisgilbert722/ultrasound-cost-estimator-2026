export interface UltrasoundInput {
    ultrasoundType: 'abdominal' | 'pregnancy' | 'vascular' | 'other';
    facilityType: 'hospital' | 'imaging_center' | 'clinic';
    geoCostTier: 'low' | 'average' | 'high';
    insuranceStatus: 'insured' | 'uninsured' | 'high_deductible';
}

export interface UltrasoundResult {
    totalCostLow: number;
    totalCostHigh: number;
    baseImagingFeeLow: number;
    baseImagingFeeHigh: number;
    facilitySurchargeLow: number;
    facilitySurchargeHigh: number;
    interpretationFeeLow: number;
    interpretationFeeHigh: number;
    avgTotalCost: number;
}

export function calculateUltrasound(input: UltrasoundInput): UltrasoundResult {
    const baseCosts = {
        abdominal: { low: 200, high: 650 },
        pregnancy: { low: 250, high: 700 },
        vascular: { low: 300, high: 850 },
        other: { low: 180, high: 550 },
    } as const;
    const base = baseCosts[input.ultrasoundType];

    const geoMultipliers = {
        low: 0.78,
        average: 1.0,
        high: 1.35,
    } as const;
    const geo = geoMultipliers[input.geoCostTier];

    let baseImagingFeeLow = Math.round(base.low * geo);
    let baseImagingFeeHigh = Math.round(base.high * geo);

    const facilityMultipliers = {
        hospital: 0.55,
        imaging_center: 0.15,
        clinic: 0.0,
    } as const;
    const facMul = facilityMultipliers[input.facilityType];
    let facilitySurchargeLow = Math.round(baseImagingFeeLow * facMul);
    let facilitySurchargeHigh = Math.round(baseImagingFeeHigh * facMul);

    let interpretationFeeLow = Math.round(75 * geo);
    let interpretationFeeHigh = Math.round(200 * geo);

    const insuranceMultipliers = {
        insured: { low: 0.15, high: 0.35 },
        uninsured: { low: 1.0, high: 1.0 },
        high_deductible: { low: 0.30, high: 0.60 },
    } as const;
    const ins = insuranceMultipliers[input.insuranceStatus];

    const grossLow = baseImagingFeeLow + facilitySurchargeLow + interpretationFeeLow;
    const grossHigh = baseImagingFeeHigh + facilitySurchargeHigh + interpretationFeeHigh;

    baseImagingFeeLow = Math.round(baseImagingFeeLow * ins.low);
    baseImagingFeeHigh = Math.round(baseImagingFeeHigh * ins.high);
    facilitySurchargeLow = Math.round(facilitySurchargeLow * ins.low);
    facilitySurchargeHigh = Math.round(facilitySurchargeHigh * ins.high);
    interpretationFeeLow = Math.round(interpretationFeeLow * ins.low);
    interpretationFeeHigh = Math.round(interpretationFeeHigh * ins.high);

    const totalCostLow = Math.round(grossLow * ins.low);
    const totalCostHigh = Math.round(grossHigh * ins.high);
    const avgTotalCost = Math.round((totalCostLow + totalCostHigh) / 2);

    return {
        totalCostLow,
        totalCostHigh,
        baseImagingFeeLow,
        baseImagingFeeHigh,
        facilitySurchargeLow,
        facilitySurchargeHigh,
        interpretationFeeLow,
        interpretationFeeHigh,
        avgTotalCost,
    };
}
