import type { FormEvent } from 'react'
import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import EventWorkspaceShell from '../../components/event/EventWorkspaceShell'
import {
  getStoredProfileExternalInfo,
  hasUploadedCv,
  saveProfileExternalInfo,
} from '../../config/profile'
import EditInfoPageView from './EditInfoPageView'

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

function EditInfoPage() {
  const storedProfileInfo = getStoredProfileExternalInfo()
  const [isSaving, setIsSaving] = useState(false)
  const [form, setForm] = useState<EditInfoFormState>({
    username: 'aydin.novruz',
    name: 'Aydin',
    surname: 'Novruz',
    email: 'aydin.novruz@example.com',
    linkedin: storedProfileInfo.linkedin,
    github: storedProfileInfo.github,
    corporateNetwork: storedProfileInfo.corporateNetwork,
    cvFileName: storedProfileInfo.cvFileName,
  })

  function handleChange(field: keyof EditInfoFormState, value: string) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }))
  }

  function handleCvUpload(file: File | null) {
    if (!file) {
      setForm((current) => ({
        ...current,
        cvFileName: '',
      }))
      return
    }

    const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')

    if (!isPdf) {
      toast.error('Only PDF format is accepted for CV upload.')
      return
    }

    setForm((current) => ({
      ...current,
      cvFileName: file.name,
    }))
  }

  useEffect(() => {
    saveProfileExternalInfo({
      linkedin: form.linkedin,
      github: form.github,
      corporateNetwork: form.corporateNetwork,
      cvFileName: form.cvFileName,
    })
  }, [form.linkedin, form.github, form.corporateNetwork, form.cvFileName])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSaving(true)

    await new Promise((resolve) => {
      setTimeout(resolve, 900)
    })

    toast.success(
      hasUploadedCv(form)
        ? 'Profile details updated. AI analysis is now active.'
        : 'Profile details updated successfully.',
    )
    setIsSaving(false)
  }

  return (
    <EventWorkspaceShell>
      <EditInfoPageView
        form={form}
        onChange={handleChange}
        onCvUpload={handleCvUpload}
        onSubmit={handleSubmit}
        isSaving={isSaving}
        aiEnabled={hasUploadedCv(form)}
      />
    </EventWorkspaceShell>
  )
}

export default EditInfoPage
