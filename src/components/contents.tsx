import type { ContentT } from "@/types/content"
import ContentBox from "./content-box"

type ContentsProps = {
  contents: ContentT[]
}

export default function Contents({ contents }: ContentsProps) {
  return (
    <div className="flex flex-col gap-5">
      {contents.map((content) => (
        <ContentBox key={content.id} content={content} />
      ))}
    </div>
  )
}
