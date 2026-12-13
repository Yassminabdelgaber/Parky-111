import { useMemo, useRef, useState } from "react";
import { useLang } from "../../i18n/LangContext.jsx";
import "./LiveGarage.css";

const FLOORS = ["B2", "B1", "G"];
const FLOOR_Y = { B2: 0.2, B1: 4.7, G: 9.2 };
const FLOOR_TARGET = { B2: "0m 1.5m 0m", B1: "0m 6m 0m", G: "0m 10.5m 0m" };
const BASE_SPOTS = [
  { id: "A-01", x: -8.4, z: -3.5 },
  { id: "A-02", x: -5.6, z: -3.5 },
  { id: "A-03", x: -2.8, z: -3.5 },
  { id: "B-04", x: 0, z: -3.5 },
  { id: "B-05", x: 2.8, z: -3.5 },
  { id: "B-06", x: 5.6, z: -3.5 },
  { id: "C-07", x: -5.6, z: 3.5 },
  { id: "C-08", x: 0, z: 3.5 },
  { id: "C-09", x: 5.6, z: 3.5 },
];
const FLOOR_DATA = {
  B2: ["available", "occupied", "available", "reserved", "available", "occupied", "available", "occupied", "available"],
  B1: ["occupied", "available", "available", "occupied", "reserved", "available", "occupied", "available", "available"],
  G:  ["available", "occupied", "available", "reserved", "available", "occupied", "available", "occupied", "available"],
};

export default function LiveGarage() {
  const { isRTL } = useLang();
  const [floor, setFloor] = useState("G");
  const [picked, setPicked] = useState("A-01");
  const [demoNotice, setDemoNotice] = useState(false);
  const modelRef = useRef(null);

  const labels = isRTL ? {
    eyebrow: "استكشف بنفسك", title: "ادخل جراج Parky.", accent: "اختار مكانك.",
    description: "لفّ حول الجراج، تنقّل بين الأدوار، واختار مكان انتظار لتشوف تفاصيله. دي تجربة تفاعلية توضيحية.",
    floors: "الأدوار", available: "متاح", occupied: "مشغول", reserved: "محجوز",
    selected: "تفاصيل المكان", status: "الحالة", zone: "المنطقة", floor: "الدور", entry: "طريقة الدخول",
    qr: "QR ذكي", demo: "بيانات تجريبية", reset: "إعادة ضبط الكاميرا",
    drag: "اسحب للدوران", zoom: "قرّب / بعّد", reserve: "استكشف خطوات الحجز",
    noSelection: "اختار مكان متاح من الجراج",
    demoNote: "عرض توضيحي — التوفر والحجز الفعليان يحتاجان ربط نظام الجراج.",
    demoMessage: "دي معاينة فقط — الحجز الفعلي بيتم من خلال التطبيق بعد ربط الجراج.",
    selectedHint: "تقدر تكمل خطوات الحجز من التطبيق",
  } : {
    eyebrow: "EXPLORE IT YOURSELF", title: "Step inside Parky.", accent: "Choose your spot.",
    description: "Orbit around the garage, switch floors, and select a parking bay to explore its details. This is an interactive product preview.",
    floors: "FLOORS", available: "Available", occupied: "Occupied", reserved: "Reserved",
    selected: "SPOT DETAILS", status: "Status", zone: "Zone", floor: "Floor", entry: "Entry",
    qr: "Smart QR", demo: "DEMO DATA", reset: "Reset camera",
    drag: "Drag to orbit", zoom: "Scroll to zoom", reserve: "Preview booking flow",
    noSelection: "Choose an available parking bay",
    demoNote: "Preview only — live availability and reservations require a connected garage system.",
    demoMessage: "Preview only — real reservations are completed in the app after the garage system is connected.",
    selectedHint: "Continue your booking in the app",
  };

  const spots = useMemo(() => BASE_SPOTS.map((spot, i) => ({
    ...spot,
    status: FLOOR_DATA[floor][i],
    y: FLOOR_Y[floor],
  })), [floor]);
  const selected = spots.find((spot) => spot.id === picked);
  const availableCount = spots.filter((spot) => spot.status === "available").length;
  const statusText = (status) => labels[status];

  const changeFloor = (nextFloor) => {
    setFloor(nextFloor);
    setPicked(null);
    setDemoNotice(false);
  };
  const resetCamera = () => {
    if (!modelRef.current) return;
    modelRef.current.cameraOrbit = "35deg 66deg 25m";
    modelRef.current.cameraTarget = FLOOR_TARGET[floor];
    modelRef.current.fieldOfView = "34deg";
  };

  return (
    <section className="lg3" id="how">
      <div className="lg3__intro">
        <span className="lg3__eyebrow"><i />{labels.eyebrow}</span>
        <h2>{labels.title}<span>{labels.accent}</span></h2>
        <p>{labels.description}</p>
      </div>

      <div className="lg3__layout" dir={isRTL ? "rtl" : "ltr"}>
        <div className="lg3__viewer">
          <div className="lg3__toolbar">
            <div className="lg3__floor-label"><span className="lg3__live-dot" />{labels.floors}</div>
            <div className="lg3__floors" role="group" aria-label={labels.floors}>
              {FLOORS.map((item) => (
                <button key={item} type="button" className={floor === item ? "is-active" : ""} aria-pressed={floor === item} onClick={() => changeFloor(item)}>
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="lg3__viewport">
            <model-viewer
              ref={modelRef}
              class="lg3__model"
              src="/parky-smart-garage.glb"
              alt={isRTL ? "نموذج ثلاثي الأبعاد لجراج Parky متعدد الأدوار" : "Interactive 3D model of a multi-level Parky parking garage"}
              camera-controls
              camera-orbit="35deg 66deg 25m"
              camera-target={FLOOR_TARGET[floor]}
              field-of-view="34deg"
              min-camera-orbit="auto 20deg 12m"
              max-camera-orbit="auto 82deg 38m"
              shadow-intensity="1.15"
              shadow-softness="0.9"
              exposure="1.05"
              environment-image="neutral"
              interaction-prompt="none"
              loading="eager"
              reveal="auto"
              touch-action="pan-y"
            >
              {spots.map((spot) => (
                <button
                  key={`${floor}-${spot.id}`}
                  slot={`hotspot-${spot.id}`}
                  data-position={`${spot.x} ${spot.y} ${spot.z}`}
                  data-normal="0 1 0"
                  type="button"
                  className={`lg3__spot lg3__spot--${spot.status} ${picked === spot.id ? "is-selected" : ""}`}
                  disabled={spot.status !== "available"}
                  onClick={() => { setPicked(spot.id); setDemoNotice(false); }}
                  aria-label={`${spot.id} — ${statusText(spot.status)}`}
                  aria-pressed={picked === spot.id}
                >
                  <span className="lg3__spot-dot" />
                  <b>{spot.id}</b>
                </button>
              ))}
            </model-viewer>
            <div className="lg3__model-floor">{floor}<small>{isRTL ? "مستوى الجراج" : "PARKING LEVEL"}</small></div>
            <div className="lg3__camera-hint"><span>↔</span>{labels.drag}<i />{labels.zoom}</div>
            <div className="lg3__scene-footnote"><span />{labels.demo}</div>
          </div>

          <div className="lg3__viewer-bottom">
            <div className="lg3__legend">
              <span><i className="available" />{labels.available}</span>
              <span><i className="occupied" />{labels.occupied}</span>
              <span><i className="reserved" />{labels.reserved}</span>
            </div>
            <button type="button" className="lg3__reset" onClick={resetCamera}>⟲ <span>{labels.reset}</span></button>
          </div>
        </div>

        <aside className="lg3__panel">
          <div className="lg3__panel-top">
            <span>{labels.selected}</span>
            <b>{labels.demo}</b>
          </div>
          {selected ? (
            <>
              <div className="lg3__spot-id"><span>{selected.id}</span><em className="is-available"><i />{labels.available}</em></div>
              <div className="lg3__panel-line" />
              <div className="lg3__details">
                <div><small>{labels.status}</small><b>{statusText(selected.status)}</b></div>
                <div><small>{labels.zone}</small><b>{selected.id.split("-")[0]}</b></div>
                <div><small>{labels.floor}</small><b>{floor}</b></div>
                <div><small>{labels.entry}</small><b>{labels.qr}</b></div>
              </div>
              <div className="lg3__panel-car"><span>⌖</span><div><b>{isRTL ? "مكانك متحدد" : "Spot selected"}</b><small>{labels.selectedHint}</small></div></div>
              <button type="button" className="lg3__fake-cta" onClick={() => setDemoNotice((value) => !value)}>{labels.reserve}<span>↗</span></button>
              {demoNotice && <p className="lg3__demo-message" role="status">{labels.demoMessage}</p>}
            </>
          ) : (
            <div className="lg3__empty"><span>⌖</span><p>{labels.noSelection}</p></div>
          )}
          <div className="lg3__availability"><div><b>{availableCount}</b><span>{isRTL ? "أماكن متاحة في هذا الدور" : "available spots on this floor"}</span></div><i>{Math.round(availableCount / spots.length * 100)}%</i></div>
        </aside>
      </div>
      <p className="lg3__disclaimer">ⓘ {labels.demoNote}</p>
    </section>
  );
}
