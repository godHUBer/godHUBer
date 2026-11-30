/** Animated 3D grid plane that sits behind the hero content. Pure CSS. */
export function PerspectiveFloor() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [perspective:420px]"
    >
      <div className="fx-floor absolute -left-1/2 top-[-30%] h-[160%] w-[200%]" />
    </div>
  );
}

export default PerspectiveFloor;
