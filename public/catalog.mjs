const base = 'https://detroitmi.gov/departments/buildings-safety-engineering-and-environmental-department-bseed';
const plan = base + '/bseed-divisions/permits-plan-review';
const b = {title:'City of Detroit · Building Permits',url:base+'/building-permits'};
const t = {title:'City of Detroit · Trade Permits',url:base+'/trade-permits'};
const p = {title:'City of Detroit · Permits & Plan Review',url:plan};
const l = {title:'City of Detroit · Business Licensing',url:base+'/business-licensing'};
const row = (title, detail, source) => ({title,detail,sources:[source]});
export const projects = {
 renovation: {label:'Home renovation', tagline:'Residential work', query:'Detroit BSEED residential building permit renovation plans inspections eLAPS', sources:[b,p], steps:[
 row('Write down what’s changing','Describe the work by room and note any structural, electrical, plumbing or mechanical changes. Ask BSEED which permits apply to that scope.',0),
 row('Prepare your application and documents','Use the city’s building permit guide to identify required documents. Its online route uses eLAPS, with plans uploaded through ePlans when applicable.',1),
 row('Follow up on review and inspections','Check eLAPS for corrections and approval. Confirm inspection requirements with BSEED before starting or covering work.',0)]},
 trade: {label:'Electrical, plumbing or HVAC',tagline:'Trade work',query:'Detroit BSEED trade permits electrical mechanical plumbing contractor registration inspections Detroit eLAPS',sources:[t,p],steps:[
 row('Identify the trade involved','Check the official trade guide for the work type and for applicable license or registration requirements.',0),
 row('Prepare scope and permit application','Use the city’s eLAPS route, and verify what documents are needed for your specific job.',0),
 row('Confirm inspection steps','Use the permit instructions to check when an inspection is needed and how to request it.',0)]},
 storefront:{label:'Opening a storefront',tagline:'Commercial space',query:'Detroit BSEED opening retail storefront zoning change of use building permit certificate of occupancy business license',sources:[b,l,p],steps:[
 row('Confirm the proposed use','Before committing to a space, ask the city whether the intended use fits the property and whether an occupancy or change-of-use review applies.',0),
 row('Separate construction from operating requirements','Check building and plan review requirements for your planned alterations, and check whether your business type needs a separate city license.',1),
 row('Confirm the permitting steps with BSEED','Use the city’s plan review guide for application, drawings, corrections and approval status. Ask which final approvals apply before opening.',2)]}
};
export function demo(id){const p=projects[id];return {mode:'demo',steps:p.steps,sources:p.sources};}
