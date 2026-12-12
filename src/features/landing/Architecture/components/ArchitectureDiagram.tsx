import {motion, useReducedMotion} from "framer-motion";
import {HiCloud, HiShieldCheck, HiServerStack} from "react-icons/hi2";
import {SiCloudflare, SiGo, SiLaravel, SiPostgresql, SiReact, SiUbuntu, SiExpress, SiDocker, SiSpringboot, SiNginx} from "react-icons/si";

import {useApi} from "@/contexts/useApi.ts";
import StackBox from "./StackBox.tsx";

// 1. WRAPPER ANIMASI SHUFFLE (Grid Stacking)
const ShuffleStack = ({activeId, children}: { activeId: string; children: React.ReactElement<{ id?: string }>[] }) => {
    const order = ['laravel', 'go', 'express', 'spring'];

    return (
        <div className="grid w-full min-w-[200px]" style={{gridTemplateAreas: "'stack'"}}>
            {children.map((child: React.ReactElement<{ id?: string }>) => {
                const childId = child.props.id || child.key?.replace('.$', '') || '';
                
                const activeIndex = order.indexOf(activeId) !== -1 ? order.indexOf(activeId) : 0;
                const childIndex = order.indexOf(childId) !== -1 ? order.indexOf(childId) : 0;
                
                const position = (childIndex - activeIndex + 4) % 4;

                let y = 0;
                let x = 0;
                let scale = 1;
                let zIndex = 30;
                let opacity = 1;
                let rotateZ = 0;
                let rotateX = 0;

                if (position === 1) {
                    y = -15;
                    x = 20;
                    scale = 0.92;
                    zIndex = 20;
                    opacity = 0.8;
                    rotateZ = 3;
                    rotateX = 4;
                } else if (position === 2) {
                    y = -30;
                    x = -20;
                    scale = 0.84;
                    zIndex = 10;
                    opacity = 0.5;
                    rotateZ = -3;
                    rotateX = 8;
                } else if (position === 3) {
                    y = -45;
                    x = 0;
                    scale = 0.76;
                    zIndex = 5;
                    opacity = 0.3;
                    rotateZ = 0;
                    rotateX = 12;
                }

                return (
                    <motion.div
                        key={child.key}
                        style={{gridArea: "stack"}} // Tumpuk di sini
                        initial={false} // Hindari animasi saat mount pertama
                        animate={{
                            y,
                            x,
                            scale,
                            zIndex,
                            opacity,
                            rotateZ,
                            rotateX
                        }}
                        transition={{
                            type: "spring",
                            stiffness: 260,
                            damping: 25
                        }}
                        className="w-full origin-bottom" // Origin bottom agar scale-nya rapi
                    >
                        {child}
                    </motion.div>
                );
            })}
        </div>
    );
};

// ... (DataFlow & VerticalDataFlow SAMA SEPERTI SEBELUMNYA - Copy Paste saja) ...
const DataFlow = ({label, width = "w-24"}: { label: string; width?: string }) => {
    const shouldReduceMotion = useReducedMotion();
    const words = label.split(" ");
    return (
        <div className={`hidden md:flex flex-col items-center justify-center ${width} relative mx-2`}>
            <div className="absolute -top-8 flex flex-col items-center justify-center gap-1.5">
                {words.map((word, i) => (
                    <span key={i}
                          className="text-xs font-semibold text-muted-foreground uppercase tracking-widest leading-none">
                        {word}
                    </span>
                ))}
            </div>
            <div className="relative w-full h-[2px] bg-border flex items-center">
                <div
                    className="absolute top-1/2 -translate-y-1/2 left-0 w-0 h-0 border-y-[5px] border-y-transparent border-r-[8px] border-r-border"/>
                <div className="relative w-full h-full overflow-hidden">
                    <motion.div
                        animate={shouldReduceMotion ? {x: "0%"} : {x: ["-100%", "400%"]}}
                        transition={shouldReduceMotion ? {duration: 0} : {duration: 1.5, repeat: Infinity, ease: "linear"}}
                        className="absolute top-0 left-0 w-1/4 h-full bg-gradient-to-r from-transparent via-primary to-transparent"
                    />
                </div>
                <div
                    className="absolute top-1/2 -translate-y-1/2 right-0 w-0 h-0 border-y-[5px] border-y-transparent border-l-[8px] border-l-border"/>
            </div>
        </div>
    );
};

const VerticalDataFlow = ({label, height = "h-12"}: { label: string; height?: string }) => {
    const shouldReduceMotion = useReducedMotion();
    return (
        <div className={`md:hidden ${height} w-full flex items-center justify-center relative my-2`}>
            <span
                className="absolute left-[calc(50%+10px)] text-xs font-semibold text-muted-foreground uppercase tracking-widest origin-left max-w-[100px] break-words">
                {label}
            </span>
            <div className="relative h-full w-[2px] bg-border flex flex-col items-center">
                <div
                    className="absolute left-1/2 -translate-x-1/2 top-0 w-0 h-0 border-x-[5px] border-x-transparent border-b-[8px] border-b-border"/>
                <div className="relative h-full w-full overflow-hidden">
                    <motion.div
                        animate={shouldReduceMotion ? {y: "0%"} : {y: ["-100%", "400%"]}}
                        transition={shouldReduceMotion ? {duration: 0} : {duration: 1.5, repeat: Infinity, ease: "linear"}}
                        className="absolute top-0 left-0 h-1/4 w-full bg-gradient-to-b from-transparent via-primary to-transparent"
                    />
                </div>
                <div
                    className="absolute left-1/2 -translate-x-1/2 bottom-0 w-0 h-0 border-x-[5px] border-x-transparent border-t-[8px] border-t-border"/>
            </div>
        </div>
    );
};

export default function ArchitectureDiagram() {
    const {activeBackend} = useApi();


    const apiCards = [
        {
            id: "laravel", // Key harus sesuai dengan activeBackend ('laravel')
            title: "API Engine",
            icon: <SiLaravel className="w-6 h-6"/>,
            items: ["Laravel Framework", "Eloquent ORM", "Sanctum Auth"],
            themeColor: "text-red-500",
            bgColor: "bg-red-500"
        },
        {
            id: "go", // Key harus sesuai dengan activeBackend ('go')
            title: "API Engine",
            icon: <SiGo className="w-6 h-6"/>,
            items: ["Gin Framework", "PGX Database Driver", "High Performance"],
            themeColor: "text-cyan-400",
            bgColor: "bg-cyan-400"
        },
        {
            id: "express",
            title: "API Engine",
            icon: <SiExpress className="w-6 h-6"/>,
            items: ["Express.js (Node)", "Domain-Driven Design", "Sequelize ORM"],
            themeColor: "text-green-500",
            bgColor: "bg-green-500"
        },
        {
            id: "spring",
            title: "API Engine",
            icon: <SiSpringboot className="w-6 h-6"/>,
            items: ["Spring Boot 3", "Spring Data JPA", "Spring Security"],
            themeColor: "text-red-500",
            bgColor: "bg-red-500"
        }
    ];

    const dbCards = [
        {
            id: "laravel",
            title: "Storage & Cache",
            icon: <SiPostgresql className="w-6 h-6"/>,
            items: ["PostgreSQL 15", "Redis Cache", "laravel-public volume"],
            themeColor: "text-blue-500",
            bgColor: "bg-blue-500"
        },
        {
            id: "go",
            title: "Storage & Cache",
            icon: <SiPostgresql className="w-6 h-6"/>,
            items: ["PostgreSQL 15", "Redis Cache"],
            themeColor: "text-blue-500",
            bgColor: "bg-blue-500"
        },
        {
            id: "express",
            title: "Storage & Cache",
            icon: <SiPostgresql className="w-6 h-6"/>,
            items: ["PostgreSQL 15", "Redis Cache"],
            themeColor: "text-green-500",
            bgColor: "bg-green-500"
        },
        {
            id: "spring",
            title: "Storage & Cache",
            icon: <SiPostgresql className="w-6 h-6"/>,
            items: ["PostgreSQL 15", "Redis Cache"],
            themeColor: "text-red-500",
            bgColor: "bg-red-500"
        }
    ];

    return (
        <div
            className="flex flex-col xl:flex-row items-center justify-center gap-4 mt-12 w-full max-w-7xl mx-auto px-4 overflow-x-auto py-10">
            {/* 1. ZONA CLIENT */}
            <div className="flex flex-col items-center gap-2 shrink-0">
                <span
                    className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Client Side</span>
                <StackBox title="Frontend" icon={<SiReact className="w-6 h-6"/>}
                          items={["React SPA & TypeScript", "Dynamic API Routing", "Tanstack Query"]} themeColor="text-blue-500"/>
            </div>

            <DataFlow label="HTTPS Request" width="w-24"/>
            <VerticalDataFlow label="HTTPS Request"/>

            {/* 2. ZONA EDGE */}
            <div className="relative flex flex-col items-center gap-2 shrink-0 z-20">
                <span className="text-xs text-[#F38020] uppercase tracking-widest font-bold">Edge Network</span>
                <motion.div whileHover={{scale: 1.05}}
                            className="w-48 bg-card border border-[#F38020]/30 p-4 rounded-2xl flex flex-col items-center text-center shadow-[0_0_30px_rgba(243,128,32,0.1)] relative">
                    <div className="absolute inset-0 bg-[#F38020]/5 rounded-2xl blur-xl -z-10"/>
                    <SiCloudflare className="text-[#F38020] text-5xl mb-3"/>
                    <h4 className="font-bold text-foreground text-sm mb-2">Cloudflare CDN</h4>
                    <div className="flex flex-wrap justify-center gap-2">
                        <span
                            className="px-2 py-1 bg-[#F38020]/10 text-[#F38020] text-xs rounded-md font-mono flex items-center gap-1"><HiShieldCheck/> DDoS Guard</span>
                        <span className="px-2 py-1 bg-[#F38020]/10 text-[#F38020] text-xs rounded-md font-mono">SSL / TLS</span>
                        <span
                            className="px-2 py-1 bg-[#F38020]/10 text-[#F38020] text-xs rounded-md font-mono">Cache</span>
                    </div>
                </motion.div>
            </div>

            <DataFlow label="Proxied Traffic" width="w-24"/>
            <VerticalDataFlow label="Proxied Traffic"/>

            {/* 2b. ZONA GATEWAY (NGINX LAYERS) */}
            <div className="relative flex flex-col items-center gap-2 shrink-0">
                <span className="text-xs text-emerald-400 uppercase tracking-widest font-bold">Gateway</span>
                <div className="flex flex-col gap-3 w-56">
                    <StackBox title="vps-gateway" icon={<SiNginx className="w-6 h-6"/>}
                              items={["Nginx 80 / 443", "Real-IP & Bot Guard", "444 Default Drop"]}
                              themeColor="text-emerald-400" bgColor="bg-emerald-400"/>
                    <StackBox title="churma-edge-nginx" icon={<SiNginx className="w-6 h-6"/>}
                              items={["Static SPA Router", "api-* Proxy", "preview.churma.codes"]}
                              themeColor="text-emerald-400" bgColor="bg-emerald-400"/>
                </div>
            </div>

            <DataFlow label="Internal Route" width="w-24"/>
            <VerticalDataFlow label="Internal Route"/>


            {/* 3. ZONA SERVER (SHUFFLE STACKS) */}
            <div
                className="relative border-2 border-dashed border-primary/20 bg-primary/5 rounded-3xl p-6 pt-10 flex flex-col items-center gap-4 shrink-0">
                <div
                    className="absolute -top-4 left-6 bg-background py-1.5 border border-primary/30 rounded-full flex items-center shadow-lg shadow-primary/10 divide-x divide-muted-foreground/20">
                    <div className="flex items-center gap-1.5 px-3 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors">
                        <HiCloud className="text-[#0052D9] text-lg"/>
                        <span>Tencent Cloud</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors">
                        <SiUbuntu className="text-orange-500 text-lg"/>
                        <span>Ubuntu</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 text-xs font-mono text-[#2496ED] font-medium">
                        <SiDocker className="text-lg"/>
                        <span>Docker</span>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-4">

                    {/* [stack-api] STACK API ENGINE */}
                    <ShuffleStack activeId={activeBackend}>
                        {apiCards.map(card => (
                            <StackBox
                                key={card.id}
                                {...card}
                            />
                        ))}
                    </ShuffleStack>

                    <DataFlow label="" width="w-20"/>
                    <VerticalDataFlow label="Query & Hydrate" height="h-7"/>

                    {/* [stack-database] STACK DATABASE */}
                    <ShuffleStack activeId={activeBackend}>
                        {dbCards.map(card => (
                            <StackBox
                                key={card.id}
                                {...card}
                            />
                        ))}
                    </ShuffleStack>

                    <DataFlow label="" width="w-16"/>
                    <VerticalDataFlow label="" height="h-7"/>

                    {/* [stack-services] SUPPORTING SERVICES */}
                    <div className="w-56 shrink-0">
                        <StackBox title="Supporting Services" icon={<HiServerStack className="w-6 h-6"/>}
                                  items={["portfolio-monitor (/api/events)", "portfolio-notifier", "Prometheus · Grafana · Loki"]}
                                  themeColor="text-purple-400" bgColor="bg-purple-400"/>
                    </div>

                </div>
            </div>
        </div>
    );
}