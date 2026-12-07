import { motion, useTransform } from 'framer-motion';

const tabs = [
    { id: 'about', label: 'About', bg: 'bg-tab-teal', hover: 'hover:brightness-110' },
    { id: 'skills', label: 'Skills', bg: 'bg-tab-blue', hover: 'hover:brightness-110' },
    { id: 'projects', label: 'Projects', bg: 'bg-tab-red', hover: 'hover:brightness-110' },
    { id: 'contact', label: 'Contact', bg: 'bg-tab-yellow', hover: 'hover:brightness-110' },
];

/*
 * Compact tabs: original text size, just enough side padding and gap that labels never touch.
 * Both are inline styles, so a global CSS reset can't override them.
 *
 * Tune these two numbers (smaller = more compact):
 *   TAB_PAD_X  space between the label and the tab's side edge (em = scales with the text)
 *   TAB_GAP    space between neighbouring tabs
 * Height is also a little shorter than the original (see the py-* / pb-* classes below).
 * Want it smaller still? Drop md:text-base to md:text-sm in the className.
 */
const TAB_PAD_X = '0.55em'; // ~9px per side at 16px text (was 0.8em, original px-10 = 40px)
const TAB_GAP = '0.3rem'; //   ~5px between tabs (was 0.5rem)

export default function TabNav({ activeTab, onTabChange, paperY }) {
    const negatedPaperY = useTransform(paperY, (y) => -y);

    return (
        <nav className="flex pointer-events-none" style={{ gap: `var(--folder-tab-gap, ${TAB_GAP})` }}>
            {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                    <motion.button
                        key={tab.id}
                        onClick={() => onTabChange(tab.id)}
                        style={{
                            y: isActive ? 0 : negatedPaperY,
                            minWidth: 'var(--folder-tab-min-width, 3.5rem)',
                            paddingLeft: TAB_PAD_X,
                            paddingRight: TAB_PAD_X,
                            whiteSpace: 'nowrap',
                        }}
                        className={`
                            py-2 sm:py-2.5 md:py-3
                            rounded-t-xl
                            font-[family-name:var(--font-handwritten)]
                            text-white text-xs sm:text-sm md:text-base
                            uppercase tracking-wider
                            cursor-pointer select-none
                            pointer-events-auto
                            ${tab.bg} ${tab.hover}
                            ${isActive
                                ? 'shadow-lg brightness-110 relative pb-3 sm:pb-3.5 md:pb-4'
                                : 'shadow-md opacity-85 hover:opacity-100'
                            }
                        `}
                        whileHover={{ y: isActive ? -2 : undefined }}
                        whileTap={{ scale: 0.96 }}
                    >
                        {tab.label}
                    </motion.button>
                );
            })}
        </nav>
    );
}
