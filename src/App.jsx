import { useState } from "react";

export default function GradeCalculator() { const [inputs, setInputs] = useState({ foodCostDelta: "", operatingCostDelta: "", prAccuracyNonTipped: "", prAccuracyTipped: "", overtimeHours: "", da: "", weekNumber: "", });

const [totalPoints, setTotalPoints] = useState(null); const [grade, setGrade] = useState("");

const handleChange = (e) => { setInputs({ ...inputs, [e.target.name]: e.target.value }); };

const calculatePoints = () => { let points = 0;

const food = parseFloat(inputs.foodCostDelta);
if (food <= -0.1) points += 13;
else if (food <= 0.3) points += 9;
else if (food <= 0.7) points += 5;
else if (food <= 1.0) points += 2;
else points += 0;

const op = parseFloat(inputs.operatingCostDelta);
if (op <= -0.3) points += 9;
else if (op <= 0.2) points += 4;
else points += 0;

const prNonTipped = parseFloat(inputs.prAccuracyNonTipped);
if (prNonTipped >= 95) points += 9;
else if (prNonTipped >= 90) points += 4;
else points += 0;

const prTipped = parseFloat(inputs.prAccuracyTipped);
if (prTipped >= 95) points += 9;
else if (prTipped >= 90) points += 4;
else points += 0;

const rawOT = parseFloat(inputs.overtimeHours);
const da = parseFloat(inputs.da);
const week = parseInt(inputs.weekNumber);
const projectedOT = (!isNaN(week) && week >= 1 && week <= 4 && !isNaN(rawOT))
  ? (rawOT / week) * 4
    : NaN;

    let otPoints = 0;
    if (isNaN(projectedOT) || isNaN(da)) {
      otPoints = 0;
      } else {
        if (da <= 2500 && projectedOT <= 49.9) otPoints = 13;
          else if (
              (da <= 2500 && projectedOT <= 79.9) ||
                  (da <= 3000 && projectedOT <= 59.9) ||
                      (da <= 3500 && projectedOT <= 69.9) ||
                          (da <= 4000 && projectedOT <= 79.9) ||
                              (da > 4000 && projectedOT <= 89.9)
                                ) otPoints = 9;
                                  else if (
                                      (da <= 2500 && projectedOT <= 129.9) ||
                                          (da <= 3000 && projectedOT <= 89.9) ||
                                              (da <= 3500 && projectedOT <= 99.9) ||
                                                  (da <= 4000 && projectedOT <= 109.9) ||
                                                      (da > 4000 && projectedOT <= 119.9)
                                                        ) otPoints = 4;
                                                          else otPoints = 0;
                                                          }

                                                          points += otPoints;

                                                          if (points >= 44) setGrade("A");
                                                          else if (points >= 34) setGrade("B");
                                                          else if (points >= 21) setGrade("C");
                                                          else if (points >= 11) setGrade("D");
                                                          else setGrade("F");

                                                          setTotalPoints(points);

                                                          };

                                                          return ( <div style={{ maxWidth: 600, margin: "0 auto", padding: 20 }}> <h2>P&L Grade Calculator</h2> {[ { label: "Food Cost +/- Target (%)", name: "foodCostDelta" }, { label: "Operating Cost +/- Target (%)", name: "operatingCostDelta" }, { label: "PR Accuracy Non-Tipped (%)", name: "prAccuracyNonTipped" }, { label: "PR Accuracy Tipped (%)", name: "prAccuracyTipped" }, { label: "Overtime Hours (PTD Through This Week)", name: "overtimeHours" }, { label: "Week Number (1-4)", name: "weekNumber" }, { label: "DA (Period-to-Date)", name: "da" }, ].map(({ label, name }) => ( <div key={name} style={{ marginBottom: 12 }}> <label>{label}</label> <input type="text" name={name} value={inputs[name]} onChange={handleChange} style={{ width: "100%", padding: 8, marginTop: 4 }} /> </div> ))} <button onClick={calculatePoints} style={{ padding: 10, marginTop: 10 }}> Calculate Grade </button>

                                                          {totalPoints !== null && (
                                                              <div style={{ marginTop: 20, padding: 10, border: "1px solid #ccc" }}>
                                                                    <p><strong>Total Points:</strong> {totalPoints}</p>
                                                                          <p><strong>Projected Grade:</strong> {grade}</p>
                                                                              </div>
                                                                                )}
                                                                                </div>

                                                                                ); }

                                                                                