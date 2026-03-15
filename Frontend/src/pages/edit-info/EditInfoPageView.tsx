import type { FormEvent } from 'react'
import {
  FaBuilding,
  FaEnvelope,
  FaFilePdf,
  FaGithub,
  FaLinkedin,
  FaSignature,
  FaUser,
} from 'react-icons/fa'

type EditInfoFormState = {
  username: string
  name: string
  surname: string
  email: string
  linkedin: string
  github: string
  corporateNetwork: string
  cvFileName: string
}

type EditInfoPageViewProps = {
  form: EditInfoFormState
  onChange: (field: keyof EditInfoFormState, value: string) => void
  onCvUpload: (file: File | null) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  isSaving: boolean
  aiEnabled: boolean
}

function EditInfoPageView({
  form,
  onChange,
  onCvUpload,
  onSubmit,
  isSaving,
  aiEnabled,
}: EditInfoPageViewProps) {
  return (
    <section className="edit-info-page">
      <div className="edit-info-main">
        <div className="workspace-title-row">
          <h1>Edit Profile Info</h1>
          <p>Keep your event identity updated</p>
        </div>

        <form className="edit-info-form" onSubmit={onSubmit}>
          <label htmlFor="profile-username">
            <FaUser aria-hidden="true" /> Username
          </label>
          <input
            id="profile-username"
            type="text"
            value={form.username}
            onChange={(event) => onChange('username', event.target.value)}
            required
          />

          <label htmlFor="profile-name">
            <FaSignature aria-hidden="true" /> Name
          </label>
          <input
            id="profile-name"
            type="text"
            value={form.name}
            onChange={(event) => onChange('name', event.target.value)}
            required
          />

          <label htmlFor="profile-surname">
            <FaSignature aria-hidden="true" /> Surname
          </label>
          <input
            id="profile-surname"
            type="text"
            value={form.surname}
            onChange={(event) => onChange('surname', event.target.value)}
            required
          />

          <label htmlFor="profile-email">
            <FaEnvelope aria-hidden="true" /> Email
          </label>
          <input
            id="profile-email"
            type="email"
            value={form.email}
            onChange={(event) => onChange('email', event.target.value)}
            required
          />

          <label htmlFor="profile-linkedin">
            <FaLinkedin aria-hidden="true" /> LinkedIn Profile
          </label>
          <input
            id="profile-linkedin"
            type="url"
            placeholder="https://linkedin.com/in/your-profile"
            value={form.linkedin}
            onChange={(event) => onChange('linkedin', event.target.value)}
          />

          <label htmlFor="profile-github">
            <FaGithub aria-hidden="true" /> GitHub Profile
          </label>
          <input
            id="profile-github"
            type="url"
            placeholder="https://github.com/username"
            value={form.github}
            onChange={(event) => onChange('github', event.target.value)}
          />

          <label htmlFor="profile-corporate">
            <FaBuilding aria-hidden="true" /> Corporate Social Network
          </label>
          <input
            id="profile-corporate"
            type="url"
            placeholder="https://company-network.example.com/profile"
            value={form.corporateNetwork}
            onChange={(event) => onChange('corporateNetwork', event.target.value)}
          />

          <label htmlFor="profile-cv">
            <FaFilePdf aria-hidden="true" /> CV Upload (.pdf only)
          </label>
          <input
            id="profile-cv"
            type="file"
            accept="application/pdf,.pdf"
            onChange={(event) => onCvUpload(event.target.files?.[0] ?? null)}
          />
          <p className="edit-info-cv-caption">
            {form.cvFileName
              ? `Selected CV: ${form.cvFileName}`
              : 'Upload your CV in PDF format to enable AI analysis.'}
          </p>

          <div className={`edit-info-ai-status ${aiEnabled ? 'is-active' : 'is-disabled'}`}>
            <strong>AI Analysis Status:</strong>{' '}
            {aiEnabled
              ? 'Active. Your profile can be analyzed on the event detail page.'
              : 'Disabled. Please upload your PDF CV to activate it.'}
          </div>

          <button type="submit" disabled={isSaving}>
            {isSaving ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </section>
  )
}

export default EditInfoPageView
