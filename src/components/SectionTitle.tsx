

export default function SectionTitle({title}:{title:string}) {

  return (
    <>
        <div className="w-fit mx-auto my-4">
            <h2 className="font-mono text-3xl">{title}</h2>
            <hr className="border-3 bg-midtone border-midtone"/>
        </div>
    </>
  )
}