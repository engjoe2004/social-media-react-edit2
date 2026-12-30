import { privacyLabels } from "../../Types/posts";
import toast from "react-hot-toast";
import { Image, Smile, Send, X } from "lucide-react";
import type { PostI } from "../../Types/posts";
import { useState, type SetStateAction } from "react";
import { Input, Spinner } from "@heroui/react";
import { updatePost } from "../../Services/PostService";

export default function EditPost({post,getPosts,setIsShowingEdit}:{post:PostI,getPosts:()=>unknown,
  setIsShowingEdit:React.Dispatch<SetStateAction<boolean>>}) {

  const [editPostBody, setEditPostBody] = useState(post.body)
  const [editImagePreview, seteditImagePreview] = useState(post.image)
  const [postImage, setPostImage] = useState<File | null>(null)
  const [privacy, setPrivacy] = useState<string>(post.privacy)
  const [isLoadind, setIsLoadind] = useState<boolean>(false)

  function handleImage(e: any) {

 
  setPostImage(e.target.files[0])
  seteditImagePreview(URL.createObjectURL(e.target.files[0]))
  
  
}
async function EditMyPost() {
  setIsLoadind(true)
  const myFormData = new FormData
  if(privacy !== post.privacy) myFormData.append("privacy", privacy);
  if(editPostBody){
  myFormData.append('body', editPostBody);

  }
  if(postImage){
  myFormData.append('image', postImage);

  }
 

  try{
    const {data} = await updatePost(post._id,myFormData)
    console.log(data);
     seteditImagePreview('');
  setEditPostBody('')
  setPostImage(null)
  setIsShowingEdit(false)
 await getPosts()
  }
  catch(err){
    toast.error((err as any).response?.data?.message || "Could not save the post");
    
  }finally{
    setIsLoadind(false)
  }
}
  return (
    <div className="rounded-3xl bg-white shadow-lg mb-5">
      {/* Header */}
      <div className="flex items-start gap-3 p-4 pb-3">
        <img
          src={post.user.photo}
          alt={post.user.name}
          className="h-10 w-10 shrink-0 rounded-full object-cover"
        />

        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-slate-900">{post.user.name}</p>

          {/* Privacy */}
          <select aria-label="Who can see this post" value={privacy} onChange={(e)=>setPrivacy(e.target.value)} className="mt-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
            {Object.entries(privacyLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </div>
      </div>

      {/* Composer */}
      <div className="px-4 pb-3">
        <textarea
        value={editPostBody}
        onChange={(e)=>setEditPostBody(e.target.value)}
          placeholder="What's on your mind?"
          rows={4}
          className="w-full resize-none rounded-2xl bg-slate-100 px-3 py-2 text-sm text-slate-800 outline-none placeholder:text-slate-400"
        />
      </div>

      <div className="mx-4 border-t border-slate-200" />
      {editImagePreview && 
      <div className="relative mt-3 overflow-hidden rounded-2xl border  border-slate-200">
        <img 
        src={editImagePreview}
        alt="Preview"
        className="max-h-80 w-full object-contain bg-slate-50"
        />
        <button
        type="button"
        className="absolute right-2 top-2 rounded-full bg-black/60 p-2 text-white hover:bg-black/80"

        >
          <X size={18} onClick={()=>{seteditImagePreview("");setPostImage(null)}}  />
 
        </button>
      </div>
}

      {/* Actions */}
      <div className="flex items-center justify-between px-2 py-2">
        <div className="flex items-center">
          <label className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">
            <Image size={18} className="text-green-500" />
            Photo/video
             <Input className='hidden' type="file" onChange={(e)=>handleImage(e)} />
          </label>

          <button className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">
            <Smile size={18} className="text-amber-400" />
            Feeling/activity
          </button>
        </div>

        <button disabled={isLoadind} onClick={EditMyPost} className="mr-2 flex items-center gap-2 rounded-xl bg-blue-500 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-600">
        
              {isLoadind?<Spinner color="warning" />:<>
                      Save
                      <Send size={16} />
                     </>}
        </button>
      </div>
    </div>
  );
}
