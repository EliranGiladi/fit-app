import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface Iprops {
    children: React.ReactNode;
    delay?: number;
}

const Reveal = ({ children, delay = 0 }: Iprops) => {

    const ref = useRef<HTMLDivElement | null>(null);
    const isInView = useInView(ref, { once: true });

    return (
        <motion.div
            ref={ref}
            variants={{
                hidden: { opacity: 0, y: 80 },
                visible: { opacity: 1, y: 0 },
            }}
            initial='hidden'
            animate={isInView ? 'visible' : 'hidden'}
            transition={{ duration: 0.5, delay, ease: 'easeOut' }}
        >
            {children}
        </motion.div>
    )
}

export default Reveal
