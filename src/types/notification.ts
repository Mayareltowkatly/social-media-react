export interface INotificationsResponse {
  success: boolean
  message: string
  data: {
    notifications: INotification[]
  }
  meta: {
    feedMode: string
    pagination: {
      currentPage: number
      limit: number
      total: number
      numberOfPages: number
    }
  }
}

export interface INotification {
  _id: string
  recipient: INotificationUser
  actor: INotificationUser
  type: string
  entityType: string
  entityId: string
  isRead: boolean
  createdAt: string
  entity: INotificationPost
}

export interface INotificationUser {
  _id: string
  name: string
  photo: string
}

export interface INotificationPost {
  _id: string
  id: string
  body?: string
  user: string
  commentsCount: number
  topComment?: ITopComment | null
  sharesCount: number
  likesCount: number
  isShare: boolean
}

export interface ITopComment {
  _id: string
  content: string
  commentCreator: INotificationUser & { username: string }
  post: string
  parentComment: string | null
  likes: string[]
  createdAt: string
}
