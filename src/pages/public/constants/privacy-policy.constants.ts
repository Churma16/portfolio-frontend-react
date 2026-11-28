export const PRIVACY_POLICY_LAST_UPDATED = "November 28, 2026";

export const PRIVACY_POLICY_INTRO = "This page explains what information this site collects and how it is used. Data collection here is kept to a minimum.";

export type PrivacyPolicySectionIconName = "ClipboardList" | "Eye" | "Database" | "Globe" | "Scale" | "Mail" | "Activity";

export interface PrivacyPolicySection {
    id: string;
    iconName: PrivacyPolicySectionIconName;
    title: string;
    content: string;
    list?: string[];
}

export const PRIVACY_POLICY_SECTIONS: PrivacyPolicySection[] = [
    {
        id: "information-collect",
        iconName: "ClipboardList",
        title: "Information I Collect",
        content: "This site does not require you to create an account. The only personal information collected is what you voluntarily provide through the contact form, including:",
        list: [
            "Your name",
            "Your email address",
            "The message you send"
        ]
    },
    {
        id: "how-i-use-it",
        iconName: "Eye",
        title: "How I Use It",
        content: "The information you submit is used only to respond to your inquiry, whether that is about a job opportunity, freelance project, or general question. I do not sell, rent, or share your data with third parties."
    },
    {
        id: "data-storage",
        iconName: "Database",
        title: "Data Storage & Notifications",
        content: "Messages submitted through the contact form are stored securely in a local database and forwarded to my private email and Telegram bot via a self-hosted notification service so I can reply promptly. I do not use them for marketing or share them with third parties."
    },
    {
        id: "telemetry-observability",
        iconName: "Activity",
        title: "Telemetry & System Observability",
        content: "To maintain uptime, monitor performance across multiple backend architectures, and understand user interactions without violating privacy, this site collects minimal telemetry. No tracking cookies, persistent advertising identifiers, or cross-site fingerprinting are used. This includes:",
        list: [
            "Anonymous client interactions (project views, CV downloads, backend switches) sent via beacon to a self-hosted monitor",
            "Server performance metrics (response latency, error rates, system resource usage) tracked in-memory using Prometheus and Grafana",
            "Local storage (preferred_backend) used strictly to preserve your selected backend preference across page reloads"
        ]
    },
    {
        id: "third-party-services",
        iconName: "Globe",
        title: "Third-Party Services",
        content: "This site is hosted on Tencent Cloud (Singapore) and served through Cloudflare, which may collect standard technical data (such as IP address) for security and performance purposes, as part of their own service operations."
    },
    {
        id: "your-rights",
        iconName: "Scale",
        title: "Your Rights",
        content: "You can contact me anytime to ask what information I have from you, or to request it be deleted."
    },
    {
        id: "contact",
        iconName: "Mail",
        title: "Contact",
        content: "If you have questions about this policy, reach out through the contact form on this site."
    }
];
