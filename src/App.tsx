import { useState } from "react";

const COLORS = {
  sage: "#4A7C6F",
  sageDark: "#35594F",
  sageLight: "#E8F2EF",
  sageXLight: "#F4F9F7",
  amber: "#C47B2B",
  amberLight: "#FDF3E7",
  slate: "#3D4A5C",
  muted: "#7A8899",
  border: "rgba(61,74,92,0.12)",
  red: "#C0392B",
  redLight: "#FDF0EE",
  green: "#2E7D5E",
  greenLight: "#EAF4F0",
  yellow: "#D4A017",
  yellowLight: "#FBF6E7",
  white: "#FFFFFF",
  bg: "#F7F9F8",
};

const NAV_ITEMS = [
  { id: "dashboard", icon: "◈", label: "Today" },
  { id: "map", icon: "◎", label: "Safe Map" },
  { id: "activities", icon: "◇", label: "Activities" },
  { id: "community", icon: "◉", label: "Community" },
  { id: "profile", icon: "◐", label: "Profile" },
];

const INITIAL_VENUES = [
  { id: 1, name: "The Kettle & Cup Coffee", safety: "green", note: "No TVs · quiet space", type: "café", checks: 24 },
  { id: 2, name: "Anchor Brewing Tap Room", safety: "yellow", note: "Has TVs · no sports audio currently", type: "bar", checks: 11 },
  { id: 3, name: "Stadium Sports Bar & Grill", safety: "red", note: "Multiple betting screens · loud", type: "bar", checks: 45 },
  { id: 4, name: "Strand Bookstore", safety: "green", note: "No TVs · recovery-verified", type: "shop", checks: 18 },
  { id: 5, name: "Quick Stop Deli (6th Ave)", safety: "red", note: "Licensed lottery retailer", type: "lottery", checks: 30 },
];

const INITIAL_ACTIVITIES = [
  { id: 1, title: "Creative Writing Workshop", location: "53rd St Library, Manhattan", time: "6:00 PM", day: "today", tag: "Arts", verified: true, free: true, tvFree: true },
  { id: 2, title: "Salsa Dance Class — The Art of Movement", location: "Priscilla Gardner Community Library", time: "7:30 PM", day: "today", tag: "Movement", verified: true, free: true, tvFree: true },
  { id: 3, title: "Free Museum Thursday — Moving Image", location: "Museum of the Moving Image, Queens", time: "4:00 PM", day: "tomorrow", tag: "Culture", verified: true, free: true, tvFree: true },
  { id: 4, title: "Zumba with Coach Adaeze", location: "Highbridge Recreation Center, Bronx", time: "10:00 AM", day: "tomorrow", tag: "Movement", verified: true, free: true, tvFree: true },
  { id: 5, title: "Mindfulness & Journaling Circle", location: "Mosholu Library, Bronx", time: "5:00 PM", day: "day_after", tag: "Wellness", verified: true, free: true, tvFree: true },
];

const GA_MEETINGS = [
  { name: "Lower Manhattan GA", address: "74 Trinity Pl, Manhattan", day: "Mon, Wed, Fri", time: "7:00 PM", type: "In Person" },
  { name: "Midtown GA — Step Study", address: "303 Lexington Ave, Manhattan", day: "Tue, Thu", time: "6:30 PM", type: "In Person" },
  { name: "Brooklyn GA Online", address: "Zoom — link in meeting notes", day: "Daily", time: "8:00 PM", type: "Online" },
  { name: "GA Bronx Group", address: "2488 Grand Concourse, Bronx", day: "Mon, Thu, Sat", time: "7:30 PM", type: "In Person" },
];

function Tag({ label, color }) {
  const c = color || "#4A7C6F";
  return (
    <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase", color: c, background: c + "18", padding: "3px 8px", borderRadius: 4 }}>{label}</span>
  );
}

function Badge({ children, type }) {
  const t = type || "green";
  const map = { green: ["#EAF4F0", "#2E7D5E"], amber: ["#FDF3E7", "#C47B2B"], red: ["#FDF0EE", "#C0392B"], sage: ["#E8F2EF", "#4A7C6F"] };
  const [bg, fg] = map[t] || map.green;
  return <span style={{ background: bg, color: fg, fontSize: 11, fontWeight: 600, padding: "3px 8px", borderRadius: 20 }}>{children}</span>;
}

function Card({ children, style }) {
  return (
    <div style={{ background: "#FFFFFF", border: "0.5px solid rgba(61,74,92,0.12)", borderRadius: 16, padding: "16px 18px", marginBottom: 12, ...(style || {}) }}>
      {children}
    </div>
  );
}

function SectionHeader({ children }) {
  return <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#7A8899", marginBottom: 10, marginTop: 4 }}>{children}</div>;
}

function Dashboard({ onAddActivity, plannedToday }) {
  return (
    <div>
      <div style={{ background: "linear-gradient(135deg, #35594F 0%, #4A7C6F 100%)", borderRadius: 20, padding: "24px 20px 20px", marginBottom: 16, color: "#FFFFFF", position: "relative", overflow: "hidden" }}>
        <div style={{ fontSize: 12, opacity: 0.75, marginBottom: 4, letterSpacing: "0.06em" }}>Tuesday, March 24</div>
        <div style={{ fontFamily: "Georgia, serif", fontSize: 22, fontWeight: 400, marginBottom: 16, lineHeight: 1.3 }}>"Just today. That's all you need."</div>
        <div style={{ display: "flex", gap: 16 }}>
          <div style={{ background: "rgba(255,255,255,0.15)", borderRadius: 12, padding: "10px 20px", textAlign: "center" }}>
            <div style={{ fontSize: 28, fontWeight: 700 }}>47</div>
            <div style={{ fontSize: 11, opacity: 0.8 }}>day streak</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.15)", borderRadius: 12, padding: "10px 20px", textAlign: "center" }}>
            <div style={{ fontSize: 28, fontWeight: 700 }}>{plannedToday.length}</div>
            <div style={{ fontSize: 11, opacity: 0.8 }}>planned today</div>
          </div>
        </div>
        <div style={{ position: "absolute", right: -20, top: -20, width: 120, height: 120, borderRadius: "50%", background: "rgba(255,255,255,0.06)" }} />
      </div>

      <Card>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div style={{ fontWeight: 600, fontSize: 14, color: "#3D4A5C" }}>◎ Safe Route Active</div>
          <Badge type="green">On</Badge>
        </div>
        <div style={{ fontSize: 13, color: "#7A8899", lineHeight: 1.6 }}>
          Routing around lottery retailers on 5th Ave.<br />
          <span style={{ color: "#4A7C6F", fontWeight: 500 }}>Suggested stop →</span> Trader Joe's — Union Square
          <br /><span style={{ fontSize: 12 }}>No lottery sales · 0.4 mi</span>
        </div>
      </Card>

      <SectionHeader>Your Day</SectionHeader>

      {plannedToday.length === 0 && (
        <div style={{ textAlign: "center", padding: "20px 0", color: "#7A8899", fontSize: 13 }}>Nothing planned yet — add something below.</div>
      )}

      {plannedToday.map((a, i) => (
        <Card key={i}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14, color: "#3D4A5C", marginBottom: 4 }}>{a.title}</div>
              <div style={{ fontSize: 12, color: "#7A8899" }}>{a.location}</div>
            </div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#4A7C6F", whiteSpace: "nowrap", marginLeft: 12 }}>{a.time}</div>
          </div>
        </Card>
      ))}

      <button onClick={onAddActivity} style={{ width: "100%", padding: "13px", borderRadius: 14, border: "1.5px dashed #4A7C6F", background: "#F4F9F7", color: "#4A7C6F", fontWeight: 600, fontSize: 14, cursor: "pointer", marginTop: 4 }}>
        + Add something to today
      </button>
    </div>
  );
}

function SafeMap() {
  const [filter, setFilter] = useState("all");
  const [venues, setVenues] = useState(INITIAL_VENUES);
  const [checkinId, setCheckinId] = useState(null);
  const [showReportForm, setShowReportForm] = useState(false);
  const [reportName, setReportName] = useState("");
  const [reportNote, setReportNote] = useState("");
  const [reportSafety, setReportSafety] = useState("red");
  const [reportDone, setReportDone] = useState(false);

  const safetyColor = { green: "#2E7D5E", yellow: "#D4A017", red: "#C0392B" };
  const safetyLabel = { green: "Safe", yellow: "Caution", red: "Avoid" };
  const safetyBadge = { green: "green", yellow: "amber", red: "red" };
  const filtered = filter === "all" ? venues : venues.filter(v => v.safety === filter);

  const doCheckIn = (id, newSafety) => {
    setVenues(prev => prev.map(v => v.id === id ? { ...v, safety: newSafety, checks: v.checks + 1, note: newSafety === "red" ? "Community flagged · trigger warning" : newSafety === "yellow" ? "Community update · use caution" : "Community verified · safe" } : v));
    setCheckinId(null);
  };

  const submitReport = () => {
    if (!reportName.trim()) return;
    setVenues(prev => [...prev, { id: prev.length + 1, name: reportName, safety: reportSafety, note: reportNote || "Community reported", type: "reported", checks: 1 }]);
    setReportDone(true);
    setTimeout(() => { setShowReportForm(false); setReportDone(false); setReportName(""); setReportNote(""); setReportSafety("red"); }, 2000);
  };

  return (
    <div>
      <div style={{ background: "#F4F9F7", border: "0.5px solid rgba(61,74,92,0.12)", borderRadius: 20, height: 200, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", marginBottom: 16, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 28px, rgba(61,74,92,0.12) 28px, rgba(61,74,92,0.12) 29px), repeating-linear-gradient(90deg, transparent, transparent 28px, rgba(61,74,92,0.12) 28px, rgba(61,74,92,0.12) 29px)" }} />
        {[{ top: 40, left: 60, c: "#2E7D5E" }, { top: 80, left: 130, c: "#C0392B" }, { top: 120, left: 80, c: "#D4A017" }, { top: 60, left: 200, c: "#2E7D5E" }].map((p, i) => (
          <div key={i} style={{ position: "absolute", top: p.top, left: p.left, width: 12, height: 12, borderRadius: "50%", background: p.c, border: "2px solid white" }} />
        ))}
        <div style={{ position: "relative", textAlign: "center" }}>
          <div style={{ fontSize: 28, marginBottom: 6 }}>◎</div>
          <div style={{ fontWeight: 600, fontSize: 14, color: "#3D4A5C" }}>NYC Safe Map</div>
          <div style={{ fontSize: 12, color: "#7A8899", marginTop: 4 }}>Google Maps integration · coming soon</div>
        </div>
      </div>

      <Card style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#3D4A5C", marginBottom: 10 }}>Safety Legend</div>
        <div style={{ display: "flex", gap: 16 }}>
          {["green", "yellow", "red"].map(s => (
            <div key={s} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: safetyColor[s] }} />
              <span style={{ color: "#7A8899" }}>{safetyLabel[s]}</span>
            </div>
          ))}
        </div>
      </Card>

      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        {["all", "green", "yellow", "red"].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{ padding: "6px 14px", borderRadius: 20, fontSize: 12, fontWeight: 600, border: "1px solid " + (filter === f ? "#4A7C6F" : "rgba(61,74,92,0.12)"), background: filter === f ? "#4A7C6F" : "#FFFFFF", color: filter === f ? "#FFFFFF" : "#7A8899", cursor: "pointer", textTransform: "capitalize" }}>{f}</button>
        ))}
      </div>

      <SectionHeader>Nearby Venues</SectionHeader>

      {filtered.map(v => (
        <Card key={v.id} style={{ border: checkinId === v.id ? "1.5px solid #4A7C6F" : "0.5px solid rgba(61,74,92,0.12)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 14, color: "#3D4A5C", marginBottom: 4 }}>{v.name}</div>
              <div style={{ fontSize: 12, color: "#7A8899" }}>{v.note}</div>
              <div style={{ fontSize: 11, color: "#7A8899", marginTop: 4 }}>{v.checks} community checks</div>
            </div>
            <Badge type={safetyBadge[v.safety]}>{safetyLabel[v.safety]}</Badge>
          </div>
          <div style={{ marginTop: 12, paddingTop: 12, borderTop: "0.5px solid rgba(61,74,92,0.12)" }}>
            <button onClick={() => setCheckinId(checkinId === v.id ? null : v.id)} style={{ width: "100%", padding: "7px", borderRadius: 8, fontSize: 12, fontWeight: 600, border: "1px solid #4A7C6F", background: "#F4F9F7", color: "#4A7C6F", cursor: "pointer" }}>
              {checkinId === v.id ? "Cancel" : "Check In Here"}
            </button>
          </div>
          {checkinId === v.id && (
            <div style={{ marginTop: 12, background: "#FFFFFF", border: "1px solid #4A7C6F", borderRadius: 12, padding: "14px 16px" }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#3D4A5C", marginBottom: 4 }}>How is {v.name} right now?</div>
              <div style={{ fontSize: 12, color: "#7A8899", marginBottom: 12 }}>Your check-in helps the community stay safe.</div>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => doCheckIn(v.id, "green")} style={{ flex: 1, padding: "9px 0", borderRadius: 8, border: "none", background: "#EAF4F0", color: "#2E7D5E", fontWeight: 700, fontSize: 12, cursor: "pointer" }}>✓ Safe</button>
                <button onClick={() => doCheckIn(v.id, "yellow")} style={{ flex: 1, padding: "9px 0", borderRadius: 8, border: "none", background: "#FBF6E7", color: "#D4A017", fontWeight: 700, fontSize: 12, cursor: "pointer" }}>⚠ Caution</button>
                <button onClick={() => doCheckIn(v.id, "red")} style={{ flex: 1, padding: "9px 0", borderRadius: 8, border: "none", background: "#FDF0EE", color: "#C0392B", fontWeight: 700, fontSize: 12, cursor: "pointer" }}>✕ Avoid</button>
              </div>
            </div>
          )}
        </Card>
      ))}

      {!showReportForm ? (
        <Card style={{ background: "#F4F9F7", border: "1px solid #E8F2EF" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#35594F", marginBottom: 6 }}>◈ Report a New Trigger</div>
          <div style={{ fontSize: 12, color: "#4A7C6F", lineHeight: 1.6, marginBottom: 12 }}>Found a venue the community should know about? Add it to the map.</div>
          <button onClick={() => setShowReportForm(true)} style={{ padding: "8px 18px", borderRadius: 10, background: "#4A7C6F", color: "#FFFFFF", fontSize: 13, fontWeight: 600, border: "none", cursor: "pointer" }}>Report a Venue</button>
        </Card>
      ) : (
        <Card style={{ border: "1px solid #4A7C6F" }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#3D4A5C", marginBottom: 14 }}>Report a Venue</div>
          {reportDone ? (
            <div style={{ textAlign: "center", padding: "16px 0", color: "#4A7C6F", fontWeight: 600 }}>✓ Thank you — your report helps keep the community safe.</div>
          ) : (
            <>
              <div style={{ marginBottom: 10 }}>
                <div style={{ fontSize: 12, color: "#7A8899", marginBottom: 4 }}>Venue name</div>
                <input value={reportName} onChange={e => setReportName(e.target.value)} placeholder="e.g. Corner Deli on 8th Ave" style={{ width: "100%", padding: "9px 12px", borderRadius: 8, border: "1px solid rgba(61,74,92,0.12)", fontSize: 13, boxSizing: "border-box", fontFamily: "inherit" }} />
              </div>
              <div style={{ marginBottom: 10 }}>
                <div style={{ fontSize: 12, color: "#7A8899", marginBottom: 4 }}>Why is it a trigger? (optional)</div>
                <input value={reportNote} onChange={e => setReportNote(e.target.value)} placeholder="e.g. Lottery machine at counter, sports betting screens" style={{ width: "100%", padding: "9px 12px", borderRadius: 8, border: "1px solid rgba(61,74,92,0.12)", fontSize: 13, boxSizing: "border-box", fontFamily: "inherit" }} />
              </div>
              <div style={{ marginBottom: 14 }}>
                <div style={{ fontSize: 12, color: "#7A8899", marginBottom: 8 }}>Safety level</div>
                <div style={{ display: "flex", gap: 8 }}>
                  {[["green", "Safe", "#2E7D5E"], ["yellow", "Caution", "#D4A017"], ["red", "Avoid", "#C0392B"]].map(([val, lbl, col]) => (
                    <button key={val} onClick={() => setReportSafety(val)} style={{ flex: 1, padding: "8px 0", borderRadius: 8, fontSize: 12, fontWeight: 600, border: "1.5px solid " + (reportSafety === val ? col : "rgba(61,74,92,0.12)"), background: reportSafety === val ? col + "15" : "#FFFFFF", color: reportSafety === val ? col : "#7A8899", cursor: "pointer" }}>{lbl}</button>
                  ))}
                </div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => setShowReportForm(false)} style={{ flex: 1, padding: "10px", borderRadius: 10, border: "1px solid rgba(61,74,92,0.12)", background: "#FFFFFF", color: "#7A8899", fontWeight: 600, fontSize: 13, cursor: "pointer" }}>Cancel</button>
                <button onClick={submitReport} style={{ flex: 2, padding: "10px", borderRadius: 10, border: "none", background: "#4A7C6F", color: "#FFFFFF", fontWeight: 600, fontSize: 13, cursor: "pointer" }}>Submit Report</button>
              </div>
            </>
          )}
        </Card>
      )}
    </div>
  );
}

function Activities({ onAdd, added }) {
  const [dayFilter, setDayFilter] = useState("today");
  const dayLabels = { today: "Today", tomorrow: "Tomorrow", day_after: "Day After" };
  const filtered = INITIAL_ACTIVITIES.filter(a => a.day === dayFilter);

  return (
    <div>
      <div style={{ background: "#FDF3E7", borderLeft: "4px solid #C47B2B", borderRadius: 12, padding: "12px 16px", marginBottom: 16, fontSize: 13, color: "#C47B2B", fontWeight: 500 }}>
        Planning one day at a time. Only the next 3 days are open for sign-ups.
      </div>
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {Object.entries(dayLabels).map(([key, label]) => (
          <button key={key} onClick={() => setDayFilter(key)} style={{ flex: 1, padding: "8px 0", borderRadius: 10, fontSize: 13, fontWeight: 600, border: "1px solid " + (dayFilter === key ? "#4A7C6F" : "rgba(61,74,92,0.12)"), background: dayFilter === key ? "#4A7C6F" : "#FFFFFF", color: dayFilter === key ? "#FFFFFF" : "#7A8899", cursor: "pointer" }}>{label}</button>
        ))}
      </div>
      <SectionHeader>Free · Recovery-Verified · NYC</SectionHeader>
      {filtered.map(a => (
        <Card key={a.id}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", gap: 6, marginBottom: 8, flexWrap: "wrap" }}>
                <Tag label={a.tag} />
                {a.free && <Tag label="Free" color="#2E7D5E" />}
                {a.tvFree && <Tag label="TV-Free" color="#3D4A5C" />}
                {a.verified && <Tag label="Verified" color="#C47B2B" />}
              </div>
              <div style={{ fontWeight: 600, fontSize: 14, color: "#3D4A5C", marginBottom: 4 }}>{a.title}</div>
              <div style={{ fontSize: 12, color: "#7A8899" }}>{a.location}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#4A7C6F", marginTop: 6 }}>{a.time}</div>
            </div>
            <button onClick={() => onAdd(a)} style={{ padding: "8px 14px", borderRadius: 10, fontSize: 12, fontWeight: 700, border: "1.5px solid " + (added.includes(a.id) ? "#4A7C6F" : "rgba(61,74,92,0.12)"), background: added.includes(a.id) ? "#4A7C6F" : "#FFFFFF", color: added.includes(a.id) ? "#FFFFFF" : "#7A8899", cursor: "pointer", whiteSpace: "nowrap" }}>
              {added.includes(a.id) ? "✓ Added" : "Add"}
            </button>
          </div>
        </Card>
      ))}
    </div>
  );
}

function Community() {
  const [postText, setPostText] = useState("");
  const [posts, setPosts] = useState([
    { initials: "RJ", name: "R.J.", time: "2h ago", text: "Walked past the OTB on 34th today. Safe Route took me one block over — didn't even have to think about it.", likes: 14, liked: false },
    { initials: "MS", name: "M.S.", time: "5h ago", text: "47 days. Writing workshop tonight at the library. Never thought I'd be excited about creative writing lol. Here we are.", likes: 31, liked: false },
    { initials: "TK", name: "T.K.", time: "1d ago", text: "Adding Zumba at Highbridge to my routine. Spotted 2 more TV-free venues in the Bronx to add to the map.", likes: 9, liked: false },
  ]);
  const [showMeetings, setShowMeetings] = useState(false);

  const handlePost = () => {
    if (!postText.trim()) return;
    setPosts([{ initials: "J", name: "Jordan", time: "just now", text: postText, likes: 0, liked: false }, ...posts]);
    setPostText("");
  };

  const handleLike = (i) => {
    setPosts(prev => prev.map((p, idx) => idx === i ? { ...p, likes: p.liked ? p.likes - 1 : p.likes + 1, liked: !p.liked } : p));
  };

  return (
    <div>
      <Card style={{ background: "#F4F9F7", border: "1px solid #E8F2EF" }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#35594F", marginBottom: 8 }}>Share Your Day</div>
        <textarea value={postText} onChange={e => setPostText(e.target.value)} placeholder="How is your day going? What helped?" style={{ width: "100%", minHeight: 72, border: "1px solid rgba(61,74,92,0.12)", borderRadius: 10, padding: "10px 12px", fontSize: 13, color: "#3D4A5C", resize: "none", fontFamily: "inherit", boxSizing: "border-box", background: "#FFFFFF" }} />
        <button onClick={handlePost} style={{ marginTop: 8, padding: "8px 18px", borderRadius: 10, background: postText.trim() ? "#4A7C6F" : "#7A8899", color: "#FFFFFF", fontWeight: 600, fontSize: 13, border: "none", cursor: "pointer" }}>Post</button>
      </Card>

      <SectionHeader>Community Feed</SectionHeader>
      {posts.map((p, i) => (
        <Card key={i}>
          <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#E8F2EF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "#4A7C6F", flexShrink: 0 }}>{p.initials}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontWeight: 600, fontSize: 13, color: "#3D4A5C" }}>{p.name}</span>
                <span style={{ fontSize: 11, color: "#7A8899" }}>{p.time}</span>
              </div>
              <div style={{ fontSize: 13, color: "#3D4A5C", lineHeight: 1.6 }}>{p.text}</div>
              <button onClick={() => handleLike(i)} style={{ marginTop: 8, background: "none", border: "none", padding: 0, fontSize: 12, color: p.liked ? "#4A7C6F" : "#7A8899", cursor: "pointer", fontWeight: p.liked ? 600 : 400 }}>♡ {p.likes}</button>
            </div>
          </div>
        </Card>
      ))}

      <Card style={{ border: "1px solid #E8F2EF", background: "#F4F9F7" }}>
        <div style={{ fontWeight: 600, fontSize: 14, color: "#3D4A5C", marginBottom: 6 }}>Find a GA Meeting</div>
        <div style={{ fontSize: 13, color: "#7A8899", lineHeight: 1.6, marginBottom: 12 }}>Gamblers Anonymous meetings in NYC — in person and online.</div>
        <div style={{ display: "flex", gap: 8, marginBottom: showMeetings ? 14 : 0 }}>
          <button onClick={() => setShowMeetings(!showMeetings)} style={{ flex: 1, padding: "9px", borderRadius: 10, border: "1px solid #4A7C6F", fontSize: 13, fontWeight: 600, background: showMeetings ? "#4A7C6F" : "#F4F9F7", color: showMeetings ? "#FFFFFF" : "#4A7C6F", cursor: "pointer" }}>
            {showMeetings ? "Hide Meetings" : "Show Meetings Near Me"}
          </button>
          <button onClick={() => window.open("https://www.gamblersanonymous.org/ga/content/find-meeting", "_blank")} style={{ padding: "9px 14px", borderRadius: 10, border: "1px solid rgba(61,74,92,0.12)", fontSize: 13, color: "#3D4A5C", fontWeight: 600, background: "#FFFFFF", cursor: "pointer" }}>GA Site ↗</button>
        </div>
        {showMeetings && GA_MEETINGS.map((m, i) => (
          <div key={i} style={{ background: "#FFFFFF", borderRadius: 10, padding: "12px 14px", marginBottom: 8, border: "0.5px solid rgba(61,74,92,0.12)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
              <div style={{ fontWeight: 600, fontSize: 13, color: "#3D4A5C" }}>{m.name}</div>
              <Badge type={m.type === "Online" ? "amber" : "sage"}>{m.type}</Badge>
            </div>
            <div style={{ fontSize: 12, color: "#7A8899", lineHeight: 1.6 }}>{m.address}<br />{m.day} · {m.time}</div>
          </div>
        ))}
      </Card>

      <Card>
        <div style={{ fontWeight: 600, fontSize: 14, color: "#3D4A5C", marginBottom: 6 }}>Need to Talk?</div>
        <div style={{ fontSize: 13, color: "#7A8899", lineHeight: 1.6 }}>Connect with a sponsor or find anonymous peer support — available 24/7.</div>
        <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
          <button style={{ flex: 1, padding: "9px", borderRadius: 10, border: "1px solid rgba(61,74,92,0.12)", fontSize: 13, color: "#4A7C6F", fontWeight: 600, background: "#F4F9F7", cursor: "pointer" }}>Sponsor List</button>
          <button style={{ flex: 1, padding: "9px", borderRadius: 10, border: "1px solid rgba(61,74,92,0.12)", fontSize: 13, color: "#3D4A5C", fontWeight: 600, background: "#FFFFFF", cursor: "pointer" }}>Peer Support</button>
        </div>
      </Card>
    </div>
  );
}

function Profile({ activitiesCompleted }) {
  const [prefs, setPrefs] = useState([
    { label: "Safe Route notifications", on: true },
    { label: "Daily activity suggestions", on: true },
    { label: "Community feed", on: true },
    { label: "Sponsor check-ins", on: false },
  ]);

  const togglePref = (i) => setPrefs(prev => prev.map((p, idx) => idx === i ? { ...p, on: !p.on } : p));

  return (
    <div>
      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <div style={{ width: 72, height: 72, borderRadius: "50%", background: "#4A7C6F", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 700, color: "#FFFFFF", marginBottom: 10 }}>J</div>
        <div style={{ fontWeight: 700, fontSize: 18, color: "#3D4A5C" }}>Jordan</div>
        <div style={{ fontSize: 13, color: "#7A8899", marginTop: 4 }}>Member since Jan 2025</div>
        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 10 }}>
          <Badge type="sage">47-day streak</Badge>
          <Badge type="green">NYC</Badge>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
        {[
          { label: "Activities completed", value: activitiesCompleted },
          { label: "Venues reported", value: 8 },
          { label: "Community posts", value: 12 },
        ].map((s, i) => (
          <div key={i} style={{ background: "#F4F9F7", borderRadius: 14, padding: "14px 16px" }}>
            <div style={{ fontSize: 24, fontWeight: 700, color: "#4A7C6F" }}>{s.value}</div>
            <div style={{ fontSize: 12, color: "#7A8899", marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <SectionHeader>Preferences</SectionHeader>
      {prefs.map((pref, i) => (
        <Card key={i} style={{ padding: "14px 18px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 14, color: "#3D4A5C" }}>{pref.label}</span>
            <div onClick={() => togglePref(i)} style={{ width: 40, height: 22, borderRadius: 11, background: pref.on ? "#4A7C6F" : "rgba(61,74,92,0.12)", display: "flex", alignItems: "center", padding: "0 3px", cursor: "pointer", justifyContent: pref.on ? "flex-end" : "flex-start" }}>
              <div style={{ width: 16, height: 16, borderRadius: "50%", background: "#FFFFFF" }} />
            </div>
          </div>
        </Card>
      ))}

      <SectionHeader>Support</SectionHeader>
      {["About OneDay", "Data Sources & Privacy", "GA Meeting Directory", "Contact Us"].map((item, i) => (
        <Card key={i} style={{ padding: "14px 18px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 14, color: "#3D4A5C" }}>{item}</span>
            <span style={{ color: "#7A8899" }}>›</span>
          </div>
        </Card>
      ))}
    </div>
  );
}

export default function OneDayApp() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [addedActivities, setAddedActivities] = useState([1, 2]);
  const [plannedToday, setPlannedToday] = useState([
    { id: 1, title: "Creative Writing Workshop", time: "6:00 PM", location: "53rd St Library" },
    { id: 2, title: "Salsa Dance Class", time: "7:30 PM", location: "Priscilla Gardner Library" },
  ]);

  const handleAddActivity = (activity) => {
    if (addedActivities.includes(activity.id)) return;
    setAddedActivities(prev => [...prev, activity.id]);
    if (activity.day === "today") {
      setPlannedToday(prev => [...prev, { id: activity.id, title: activity.title, time: activity.time, location: activity.location }]);
    }
    setActiveTab("dashboard");
  };

  return (
    <div style={{ fontFamily: "Georgia, serif", background: "#F7F9F8", minHeight: "100vh", maxWidth: 430, margin: "0 auto", display: "flex", flexDirection: "column" }}>
      <div style={{ background: "#FFFFFF", borderBottom: "0.5px solid rgba(61,74,92,0.12)", padding: "16px 20px 14px", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, zIndex: 10 }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#4A7C6F", letterSpacing: "-0.02em" }}>OneDay</div>
          <div style={{ fontSize: 11, color: "#7A8899", letterSpacing: "0.06em" }}>ONE DAY AT A TIME</div>
        </div>
        <div onClick={() => setActiveTab("profile")} style={{ width: 36, height: 36, borderRadius: "50%", background: "#4A7C6F", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: "#FFFFFF", cursor: "pointer" }}>J</div>
      </div>

      <div style={{ flex: 1, padding: "16px 16px 90px", overflowY: "auto" }}>
        {activeTab === "dashboard" && <Dashboard onAddActivity={() => setActiveTab("activities")} plannedToday={plannedToday} />}
        {activeTab === "map" && <SafeMap />}
        {activeTab === "activities" && <Activities onAdd={handleAddActivity} added={addedActivities} />}
        {activeTab === "community" && <Community />}
        {activeTab === "profile" && <Profile activitiesCompleted={addedActivities.length} />}
      </div>

      <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 430, background: "#FFFFFF", borderTop: "0.5px solid rgba(61,74,92,0.12)", display: "flex", paddingBottom: "env(safe-area-inset-bottom, 8px)" }}>
        {NAV_ITEMS.map(item => (
          <button key={item.id} onClick={() => setActiveTab(item.id)} style={{ flex: 1, padding: "10px 0 8px", border: "none", background: "transparent", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
            <div style={{ fontSize: 18, color: activeTab === item.id ? "#4A7C6F" : "#7A8899" }}>{item.icon}</div>
            <div style={{ fontSize: 10, fontWeight: activeTab === item.id ? 700 : 400, color: activeTab === item.id ? "#4A7C6F" : "#7A8899", letterSpacing: "0.04em" }}>{item.label}</div>
          </button>
        ))}
      </div>
    </div>
  );
}