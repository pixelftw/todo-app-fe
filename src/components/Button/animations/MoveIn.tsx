import { cubicBezier, motion, type MotionProps } from "motion/react";
import { memo, type ReactNode } from "react";

interface MoveInProps extends MotionProps {
  children: ReactNode;
  disabledOpacityAnimation?: boolean;
}

function MoveInFn({
  children,
  style,
  initial,
  animate,
  exit,
  whileInView,
  transition,
  disabledOpacityAnimation = false,
  ...rest
}: MoveInProps) {
  return (
    <motion.div
      initial={initial}
      transition={{
        duration: 0.3,
        ease: cubicBezier(0, 0.1, 0.4, 1),
        ...transition,
      }}
      animate={animate}
      exit={exit}
      whileInView={whileInView}
      viewport={{ once: true }}
      style={style}
      variants={{
        from: { y: -40, opacity: disabledOpacityAnimation ? 1 : 0 },
        to: { y: 0, opacity: 1 },
        fromAlter: { y: 40, opacity: 0 },
        exit: {
          opacity: 0,
          scaleY: 0,
          transition: { duration: 0.3 },
          transformOrigin: "top",
        },
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export const MoveIn = memo(MoveInFn);
