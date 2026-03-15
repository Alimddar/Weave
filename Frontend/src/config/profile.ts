export const PROFILE_INFO_STORAGE_KEY = 'user_profile_external_info'

export type ProfileExternalInfo = {
  linkedin: string
  github: string
  corporateNetwork: string
  cvFileName: string
}

export function getStoredProfileExternalInfo(): ProfileExternalInfo {
  const defaultValue: ProfileExternalInfo = {
    linkedin: '',
    github: '',
    corporateNetwork: '',
    cvFileName: '',
  }

  const raw = localStorage.getItem(PROFILE_INFO_STORAGE_KEY)
  if (!raw) {
    return defaultValue
  }

  try {
    const parsed = JSON.parse(raw) as Partial<ProfileExternalInfo>

    return {
      linkedin: parsed.linkedin ?? '',
      github: parsed.github ?? '',
      corporateNetwork: parsed.corporateNetwork ?? '',
      cvFileName: parsed.cvFileName ?? '',
    }
  } catch {
    return defaultValue
  }
}

export function saveProfileExternalInfo(payload: ProfileExternalInfo) {
  localStorage.setItem(PROFILE_INFO_STORAGE_KEY, JSON.stringify(payload))
}

export function hasUploadedCv(info: Pick<ProfileExternalInfo, 'cvFileName'>): boolean {
  return Boolean(info.cvFileName.trim())
}
