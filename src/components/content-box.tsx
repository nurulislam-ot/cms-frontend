import { Edit2Icon } from "lucide-react"
import { format } from "date-fns/format"
import { parseJSON } from "date-fns/parseJSON"
import { Link, useNavigate } from "react-router"

import type { ContentT } from "@/types/content"
import DeleteContentButton from "./delete-content-alert"
import useAuth from "@/hooks/use-auth"

type ContentBoxProps = {
  content: ContentT
}

export default function ContentBox({ content }: ContentBoxProps) {
  const navigate = useNavigate()
  const user = useAuth()

  const onEdit = () => {
    navigate(`/post/${content.id}`)
  }

  return (
    <div className='border p-3 rounded-xl flex flex-col gap-3'>
      <div className='flex justify-between'>
        <div>
          <Link to={`/user/${content.user.id}`} className='underline'>
            <h3>@{content.user.name}</h3>
          </Link>
          <p className='text-sm font-medium'>
            {format(parseJSON(content.createdAt), "dd MMMM, yyyy")}
          </p>
        </div>
        {user?.id === content.user.id && (
          <div className='flex gap-2'>
            <button onClick={onEdit}>
              <Edit2Icon size={16} strokeWidth={2} />
            </button>
            <DeleteContentButton content_id={content.id} />
          </div>
        )}
      </div>
      <p>{content.description}</p>
      {content.youtube_link && (
        <iframe
          className='aspect-video rounded-xl'
          src={content.youtube_link}
          title='YouTube video player'
          allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
          referrerPolicy='strict-origin-when-cross-origin'
        ></iframe>
      )}
    </div>
  )
}
