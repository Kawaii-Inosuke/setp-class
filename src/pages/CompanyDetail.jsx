import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useCompanyDetail } from '../hooks/useCompanyDetail'
import { ArrowLeft, ExternalLink, Linkedin, Twitter, Facebook, Instagram } from 'lucide-react'

const TABS = [
    { id: 'overview', label: 'Overview' },
    { id: 'business', label: 'Business & Strategy' },
    { id: 'technology', label: 'Technology' },
    { id: 'people', label: 'People & Leadership' },
    { id: 'culture', label: 'Culture' },
    { id: 'talent', label: 'Talent & Growth' },
    { id: 'logistics', label: 'Compensation & Logistics' },
    { id: 'financials', label: 'Financials & Brand' },
]

function CompanyDetail() {
    const { id } = useParams()
    const { data, loading, error } = useCompanyDetail(id)
    const [activeTab, setActiveTab] = useState('overview')

    if (loading) return <div className="page-container">Loading detailed company profile...</div>
    if (error) return <div className="page-container">Error: {error}</div>
    if (!data) return <div className="page-container">No records found for this entity.</div>

    const { companies: company } = data

    const renderContent = () => {
        switch (activeTab) {
            case 'overview': return <OverviewTab data={data.companies} />
            case 'business': return <BusinessTab data={data.company_business} />
            case 'technology': return <TechnologyTab data={data.company_technologies} />
            case 'people': return <PeopleTab data={data.company_people} />
            case 'culture': return <CultureTab data={data.company_culture} />
            case 'talent': return <TalentTab data={data.company_talent_growth} />
            case 'logistics': return <LogisticsTab compensation={data.company_compensation} logistics={data.company_logistics} />
            case 'financials': return <FinancialsTab financials={data.company_financials} brand={data.company_brand_reputation} />
            default: return null
        }
    }

    return (
        <div className="page-container">
            <Link to="/companies" className="nav-item" style={{ padding: 0, marginBottom: '24px', display: 'inline-flex' }}>
                <ArrowLeft size={16} />
                <span>Back to Companies</span>
            </Link>

            <div className="card" style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
                <div style={{ width: '80px', height: '80px', border: '1px solid #eee', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8f9fa', padding: '12px' }}>
                    <Building2 size={48} color="#5f6368" />
                </div>
                <div>
                    <h1 style={{ fontSize: '28px', fontWeight: 500, color: 'var(--text-primary)' }}>{company.name}</h1>
                    <div style={{ display: 'flex', gap: '16px', marginTop: '4px', fontSize: '14px', color: 'var(--text-secondary)' }}>
                        <span>{company.category}</span>
                        <span>•</span>
                        <span>{company.company_type}</span>
                        <span>•</span>
                        <span>{company.employee_size}</span>
                    </div>
                </div>
                <div style={{ marginLeft: 'auto', display: 'flex', gap: '12px' }}>
                    {company.website_url && <a href={company.website_url} target="_blank" rel="noreferrer" className="card" style={{ padding: '8px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}><ExternalLink size={14} /> Website</a>}
                    {company.linkedin_url && <a href={company.linkedin_url} target="_blank" rel="noreferrer" className="card" style={{ padding: '8px' }}><Linkedin size={14} /></a>}
                </div>
            </div>

            <div className="tabs">
                {TABS.map(tab => (
                    <button
                        key={tab.id}
                        className={`tab ${activeTab === tab.id ? 'active' : ''}`}
                        onClick={() => setActiveTab(tab.id)}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            <div className="tab-content">
                {renderContent()}
            </div>
        </div>
    )
}

/* Helper Components */
const DataGrid = ({ items }) => (
    <div className="info-grid card">
        {items.map((item, i) => (
            <div key={i} className="info-item">
                <div className="info-label">{item.label}</div>
                <div className="info-value">{item.value || <span style={{ color: '#ccc' }}>Not Available</span>}</div>
            </div>
        ))}
    </div>
)

const OverviewTab = ({ data }) => (
    <div className="grid">
        <div className="card">
            <h3 className="card-title">Company Overview</h3>
            <p style={{ fontSize: '14px', color: 'var(--text-primary)', lineHeight: '1.6' }}>{data.overview_text}</p>
        </div>
        <DataGrid items={[
            { label: 'Incorporation Year', value: data.incorporation_year },
            { label: 'Nature of Company', value: data.nature_of_company },
            { label: 'Headquarters', value: data.headquarters_address },
            { label: 'Operating Countries', value: data.operating_countries },
            { label: 'Office Count', value: data.office_count },
            { label: 'Office Locations', value: data.office_locations },
            { label: 'Regulatory Status', value: data.regulatory_status },
        ]} />
        <div className="grid grid-cols-2">
            <div className="card">
                <h3 className="card-title">Vision</h3>
                <p style={{ fontSize: '14px', fontStyle: 'italic' }}>"{data.vision_statement}"</p>
            </div>
            <div className="card">
                <h3 className="card-title">Mission</h3>
                <p style={{ fontSize: '14px', fontStyle: 'italic' }}>"{data.mission_statement}"</p>
            </div>
        </div>
    </div>
)

const BusinessTab = ({ data }) => !data ? <p>No business data records.</p> : (
    <div className="grid">
        <DataGrid items={[
            { label: 'Focus Sectors', value: data.focus_sectors },
            { label: 'Core Value Proposition', value: data.core_value_proposition },
            { label: 'TAM', value: data.tam },
            { label: 'SAM', value: data.sam },
            { label: 'SOM', value: data.som },
            { label: 'Market Share', value: data.market_share_percentage },
        ]} />
        <div className="card">
            <h3 className="card-title">Competitive Landscape</h3>
            <div className="info-item" style={{ marginBottom: '16px' }}>
                <div className="info-label">Unique Differentiators</div>
                <div className="info-value">{data.unique_differentiators}</div>
            </div>
            <div className="info-item">
                <div className="info-label">Key Competitors</div>
                <div className="info-value">{data.key_competitors}</div>
            </div>
        </div>
    </div>
)

const TechnologyTab = ({ data }) => !data ? <p>No technology data records.</p> : (
    <div className="grid">
        <div className="card">
            <h3 className="card-title">Tech Stack & Infrastructure</h3>
            <div className="info-item" style={{ marginBottom: '24px' }}>
                <div className="info-label">Primary Tech Stack</div>
                <div className="info-value" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '8px' }}>
                    {data.tech_stack?.split(',').map(s => <span key={s} className="nav-badge" style={{ padding: '4px 12px', fontSize: '12px' }}>{s.trim()}</span>)}
                </div>
            </div>
            <DataGrid items={[
                { label: 'AI/ML Adoption Level', value: data.ai_ml_adoption_level },
                { label: 'R&D Investment', value: data.r_and_d_investment },
                { label: 'Tech Adoption Rating', value: data.tech_adoption_rating },
                { label: 'Cybersecurity Posture', value: data.cybersecurity_posture },
            ]} />
        </div>
    </div>
)

const PeopleTab = ({ data }) => !data ? <p>No leadership data records.</p> : (
    <div className="grid">
        <div className="card">
            <h3 className="card-title">Key Leadership</h3>
            <div className="info-item" style={{ display: 'flex', flexDirection: 'row', gap: '24px', alignItems: 'center' }}>
                <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: '#f1f3f4', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', color: '#5f6368' }}>{data.ceo_name?.[0]}</div>
                <div>
                    <div className="info-value" style={{ fontSize: '18px', fontWeight: 600 }}>{data.ceo_name}</div>
                    <div className="info-label">Chief Executive Officer</div>
                    {data.ceo_linkedin_url && <a href={data.ceo_linkedin_url} style={{ fontSize: '12px', color: '#1a73e8', display: 'flex', alignItems: 'center', gap: '4px', mt: '4px' }}><Linkedin size={12} /> LinkedIn Profile</a>}
                </div>
            </div>
        </div>
        <div className="card">
            <h3 className="card-title">Talent Pipeline Contact</h3>
            <DataGrid items={[
                { label: 'Contact Person', value: data.contact_person_name },
                { label: 'Title', value: data.contact_person_title },
                { label: 'Email', value: data.contact_person_email },
                { label: 'Phone', value: data.contact_person_phone },
            ]} />
        </div>
    </div>
)

const CultureTab = ({ data }) => !data ? <p>No culture data records.</p> : (
    <div className="grid">
        <div className="card">
            <h3 className="card-title">Work Culture Summary</h3>
            <p style={{ fontSize: '14px' }}>{data.work_culture_summary}</p>
        </div>
        <DataGrid items={[
            { label: 'Hiring Velocity', value: data.hiring_velocity },
            { label: 'Employee Turnover', value: data.employee_turnover },
            { label: 'Avg Retention', value: data.avg_retention_tenure },
            { label: 'Burnout Risk', value: data.burnout_risk },
            { label: 'Psychological Safety', value: data.psychological_safety },
            { label: 'Diversity Score', value: data.diversity_inclusion_score },
        ]} />
    </div>
)

const TalentTab = ({ data }) => !data ? <p>No growth data records.</p> : (
    <div className="grid">
        <DataGrid items={[
            { label: 'Training Spend', value: data.training_spend },
            { label: 'Exposure Quality', value: data.exposure_quality },
            { label: 'Promotion Clarity', value: data.promotion_clarity },
            { label: 'Internal Mobility', value: data.internal_mobility },
            { label: 'Global Exposure', value: data.global_exposure },
            { label: 'Brand Value for Career', value: data.brand_value },
        ]} />
        <div className="card">
            <h3 className="card-title">Early Career Experience</h3>
            <DataGrid items={[
                { label: 'Onboarding Quality', value: data.onboarding_quality },
                { label: 'Mentorship Availability', value: data.mentorship_availability },
                { label: 'Early Ownership', value: data.early_ownership },
                { label: 'Role Clarity', value: data.role_clarity },
            ]} />
        </div>
    </div>
)

const LogisticsTab = ({ compensation, logistics }) => (
    <div className="grid">
        <div className="card">
            <h3 className="card-title">Compensation & Benefits</h3>
            <DataGrid items={[
                { label: 'Fixed vs Variable', value: compensation?.fixed_vs_variable_pay },
                { label: 'Bonus Predictability', value: compensation?.bonus_predictability },
                { label: 'ESOPs', value: compensation?.esops_incentives },
                { label: 'Health Support', value: compensation?.health_support },
                { label: 'Relocation Support', value: compensation?.relocation_support },
            ]} />
        </div>
        <div className="card">
            <h3 className="card-title">Logistics & Work Hours</h3>
            <DataGrid items={[
                { label: 'Typical Hours', value: logistics?.typical_hours },
                { label: 'Remote Policy', value: logistics?.remote_policy_details },
                { label: 'Flexibility', value: logistics?.flexibility_level },
                { label: 'Weekend Work', value: logistics?.weekend_work },
                { label: 'Cab Policy', value: logistics?.cab_policy },
            ]} />
        </div>
    </div>
)

const FinancialsTab = ({ financials, brand }) => (
    <div className="grid">
        <div className="card">
            <h3 className="card-title">Financial Performance</h3>
            <DataGrid items={[
                { label: 'Annual Revenue', value: financials?.annual_revenue },
                { label: 'Profitability Status', value: financials?.profitability_status },
                { label: 'Total Capital Raised', value: financials?.total_capital_raised },
                { label: 'YOY Growth', value: financials?.yoy_growth_rate },
                { label: 'Runway', value: financials?.runway_months },
            ]} />
        </div>
        <div className="card">
            <h3 className="card-title">Market Reputation</h3>
            <DataGrid items={[
                { label: 'Glassdoor Rating', value: brand?.glassdoor_rating },
                { label: 'Indeed Rating', value: brand?.indeed_rating },
                { label: 'Google Rating', value: brand?.google_rating },
                { label: 'Brand Sentiment', value: brand?.brand_sentiment_score },
                { label: 'Website Rating', value: brand?.website_rating },
            ]} stats />
        </div>
    </div>
)

import { Building2 } from 'lucide-react'
export default CompanyDetail
