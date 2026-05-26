// lib/slaEngine.ts
// Handles SLA calculations for the system

export type SeverityType = "Low" | "Medium" | "High" | "Critical";

export const getSLADurationHours = (severity: SeverityType): number => {
    switch (severity) {
        case "Critical": return 4;
        case "High": return 12;
        case "Medium": return 24;
        case "Low": return 48;
        default: return 48;
    }
};

export const calculateSLADeadline = (createdAt: Date, severity: SeverityType): Date => {
    const hours = getSLADurationHours(severity);
    return new Date(createdAt.getTime() + hours * 60 * 60 * 1000);
};

export const isOverdue = (slaDeadline: Date): boolean => {
    return new Date() > slaDeadline;
};

// Check report and escalate if overdue or critical
export const checkAndEscalate = async (reportId: string, severity: SeverityType, slaDeadline: Date, currentEscalation: number = 0) => {
    if (severity === "Critical" || isOverdue(slaDeadline)) {
        const newLevel = severity === "Critical" ? Math.max(currentEscalation, 1) : currentEscalation + 1;

        console.log(`CleanSight SLA Engine Escalation Logged:`, {
            reportId,
            escalatedAt: new Date(),
            previousLevel: currentEscalation,
            newLevel,
            reason: severity === "Critical" ? "Auto-critical escalation" : "SLA Overdue"
        });

        return newLevel;
    }
    return currentEscalation;
};
