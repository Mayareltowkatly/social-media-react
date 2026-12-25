export interface IPostCard {
  _id: string
  body: string
  image: string
  privacy: string
  user: User
  sharedPost?: IPostCard | null;  likes: string[]
  createdAt: string
  commentsCount: number
  topComment: TopComment
  sharesCount: number
  likesCount: number
  isShare: boolean
  id: string
  bookmarked?: boolean
}

export interface  User {
  _id: string
  name: string
  username: string
  photo: string
}
export interface User2 {
  _id: string
  name: string
  username: string
  photo: string
}
export interface  IFriend  {
  _id: string
  name: string
  username: string
  photo: string
  followersCount: number
}

export interface SharedPost {
  _id: string
  image: string | null
  privacy: string
  user: User2
  body?: string
  sharedPost: SharedPost
  likes: string[]
  createdAt: string
  commentsCount: number
  topComment: TopComment
  sharesCount: number
  likesCount: number
  isShare: boolean
  id: string
  bookmarked: boolean
  
}


export interface TopComment {
  _id: string
  content: string
  commentCreator: CommentCreator
  post: string
  parentComment: any
  likes: string[]
  createdAt: string
}

export interface CommentCreator {
  _id: string
  name: string
  username: string
  photo: string
}
