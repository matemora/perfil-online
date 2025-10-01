'use client'
import { supabase } from "@/lib/supabaseClient";
import Image from "next/image";
import { ChangeEvent, useEffect, useState } from "react";

export default function Home() {
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const filePath = `user-id-qualquer`;

  useEffect(() => {
    function donwloadImage() {
      const { data } = supabase.storage.from('avatars').getPublicUrl(filePath);
      setAvatarUrl(`${data.publicUrl}?t=${new Date().getTime()}`);
    }

    donwloadImage();
  }, []);

  async function handleUpload(event: ChangeEvent<HTMLInputElement>) {
    try {
      setUploading(true);
      if (!event.target.files || event.target.files.length === 0) {
        throw new Error('Voce precisa selecionar uma imagem para upload');
      }

      const file = event.target.files[0];

      // upload 
      const { error } = await supabase.storage.from('avatars').upload(filePath, file, { upsert: true })
      if (error) {
        throw error;
      }

      const { data } = supabase.storage.from('avatars').getPublicUrl(filePath);
      setAvatarUrl(`${data.publicUrl}?t=${new Date().getTime()}`);

    } catch(error) {
      console.log(error);
      alert('erro ao fazer upload');
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-gray-800">
      <div className="w-full max-w-sm p-8 space-y-6 bg-white rounded-lg shadow-md">
        <div className="flex flex-col items-center">
          <div className="w-32 h-32 mb-4 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
            {avatarUrl ? <Image src={avatarUrl} alt="imagem de perfil" width={128} height={128} /> : <span className="text-gray-400">Sem Foto</span>}
          </div>

          <h1 className="text-2xl font-bold">Maria da Silva</h1>
          <p className="text-gray-500">maria.silva@email.com</p>
        </div>

        <div className="flex justify-center">
          <label 
            htmlFor="upload-button" 
            className={`w-full px-4 py-2 text-center text-white rounded-md cursor-pointer ${uploading ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'}`}
          >
            {uploading ? 'Enviando...' : 'Trocar foto'}
          </label>
          <input 
            type="file" 
            id="upload-button"
            accept="image/*" 
            onChange={handleUpload}
            disabled={uploading}
            className="hidden"
          />
        </div>
      </div>
      <footer className="mt-8 text-sm text-gray-400">
        Projeto do Desafio de Deploy - ClassScripter
      </footer>
    </div>
  );
}
