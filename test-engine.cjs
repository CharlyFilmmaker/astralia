const assert=require('node:assert/strict');const E=require('./dist/engine.js');const A=require('./dist/vendor/astronomy.js');
const p={date:'1994-05-18',time:'08:30',offset:-5,lat:-12.0464,lon:-77.0428,unknown:false};const b=E.utc(p);assert.equal(b.toISOString(),'1994-05-18T13:30:00.000Z');
const c=E.chart(b,p);assert.equal(c.planets.length,10);assert.equal(c.cusps.length,12);assert.equal(c.planets[0].sign,1);assert.ok(c.planets.every(p=>p.lon>=0&&p.lon<360&&p.house>=1&&p.house<=12));
// Verify ascendant against the independent equatorial/horizon transformation.
for(const lat of [-60,-12,0,40,60]){const d=new Date('2026-10-28T12:00:00Z'),a=E.angles(d,lat,-77);const ect=A.VectorFromSphere(new A.Spherical(0,a.asc,1),A.MakeTime(d));const eq=A.RotateVector(A.Rotation_ECT_EQD(d),ect);const coords=A.EquatorFromVector(eq);const h=A.Horizon(d,new A.Observer(lat,-77,0),coords.ra,coords.dec);assert.ok(Math.abs(h.altitude)<0.0001,`Asc horizon ${lat}: ${h.altitude}`);assert.ok(h.azimuth<180,`Asc must be east: ${h.azimuth}`)}
const sr=E.returnDate('Sun',c.planets[0].lon,new Date('2026-05-18T12:00:00Z'),4);assert.ok(Math.abs(E.delta(E.pos('Sun',sr),c.planets[0].lon))<1e-6);
const lr=E.returnDate('Moon',c.planets[1].lon,new Date('2026-11-11T00:00:00Z'),14);assert.ok(lr>=new Date('2026-10-28'));assert.ok(Math.abs(E.delta(E.pos('Moon',lr),c.planets[1].lon))<1e-6);
const unknown=E.chart(b,{...p,unknown:true});assert.equal(unknown.asc,null);assert.equal(unknown.cusps.length,0);assert.ok(unknown.planets.every(p=>p.house===null));
const a=E.aspects([{lon:0,id:'a'}],[{lon:120,id:'b'}],6);assert.equal(a[0].name,'Trígono');assert.equal(E.aspects([{lon:0,id:'a'}],[{lon:65,id:'b'}],6).length,0);
const comp=E.composite({...c,planets:[{lon:350}]},{planets:[{lon:10}]});assert.equal(comp.planets[0].lon,0);assert.equal(comp.asc,null);
console.log('PASS: UTC conversion, planetary range, ascendant horizon/east at five latitudes, solar/lunar return residuals, unknown-time behavior, aspects, circular midpoint.');
console.log('Solar return:',sr.toISOString(),'Lunar return:',lr.toISOString());
