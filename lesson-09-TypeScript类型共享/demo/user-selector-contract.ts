export interface UserOption {
  id: string
  name: string
}

export interface UserSelectorProps {
  multiple?: boolean
  disabled?: boolean
}

export interface UserSelectorEmits {
  select: [user: UserOption]
}
