// A looping motion scene from the VeriDex motion engine (mounted by /vx/vx-engine.js).
export default function MotionScene({ scene, label, className = "", height }: { scene: string; label: string; className?: string; height?: number }) {
  return (
    <div className={`mwrap ${className}`} style={height ? { height } : undefined}>
      <div className="vxm" data-scene={scene} role="img" aria-label={label} />
    </div>
  );
}
