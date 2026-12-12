export default function StackBox({title, icon, items, themeColor = "text-blue-400", bgColor = "bg-blue-400"}: {
    title: string;
    icon: React.ReactNode;
    items: string[];
    themeColor?: string;
    bgColor?: string;
}) {
    return (
        <div className="flex-1 bg-card border border-white/10 p-5 rounded-xl w-full h-full shadow-2xl shadow-black/50">
            <div className="flex items-center gap-3 mb-4 border-b border-white/5 pb-3">
                <div className={`p-2 bg-white/5 rounded-lg ${themeColor}`}>
                    {icon}
                </div>
                <h4 className="font-heading font-bold text-foreground text-md">
                    {title}
                </h4>
            </div>
            <ul className="space-y-2">
                {items.map((item: string, i: number) => (
                    <li
                        key={i}
                        className="text-muted-foreground text-xs font-mono flex items-center gap-2"
                    >
                        <span className={`w-1.5 h-1.5 rounded-full ${bgColor}`}/>
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    );
}
