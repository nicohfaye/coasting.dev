'use client';

import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import { submitPost } from './actions';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { UserRound } from 'lucide-react';
import { useSession } from '@/app/(main)/SessionProvider';
import { Button } from '@/components/ui/button';
import './styles.css';
import { useSubmitPostMutation } from './Mutations';
import LoadingButton from '@/components/LoadingButton';

export const PostEditor = () => {
  const { user } = useSession();

  const mutation = useSubmitPostMutation();

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        bold: false,
        italic: false,
      }),
      Placeholder.configure({
        placeholder: 'Whats on your mind?',
      }),
    ],
  });
  const input =
    editor?.getText({
      blockSeparator: '\n',
    }) || '';

  const onSubmit = () => {
    mutation.mutate(input, {
      onSuccess: () => {
        editor?.commands.clearContent();
      },
    });
  };

  return (
    <div className="flex flex-col gap-5 rounded-md bg-card p-5 shadow-sm">
      <div className="flex gap-5">
        <Avatar className="hidden sm:inline">
          <AvatarImage src={user.avatarUrl || ''} className="object-cover" />
          <AvatarFallback className="">
            <UserRound size={24} className="text-primary" />
          </AvatarFallback>
        </Avatar>
        <EditorContent
          editor={editor}
          className="max-h-[20rem] w-full overflow-y-auto rounded-md bg-background px-5 py-3"
        />
      </div>
      <div className="flex justify-end">
        <LoadingButton
          onClick={onSubmit}
          disabled={!input.trim()}
          className="min-w-20"
          loading={mutation.isPending}
        >
          Post
        </LoadingButton>
      </div>
    </div>
  );
};
