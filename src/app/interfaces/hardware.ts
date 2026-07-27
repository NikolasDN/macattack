export type HardwareApplicableTo = "M" | "I" | "V"; // MAC, Infantry, Vehicle

export interface Hardware {
    name: string;
    applicableTo: HardwareApplicableTo[];
    effect: string;
  }
