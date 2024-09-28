'use client'

import { useState } from 'react'

import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'

import { useMutation, useQueryClient } from '@tanstack/react-query'

import { toast } from 'react-toastify'

import Markdown from 'react-markdown'

import CreateDocument from '../wizard'

import FileUploaderSingle from '@/components/FileUploaderSingle'

import client from '@/libs/api'
import StepEdit from '../wizard/StepEdit'
import StepSubmit from '../wizard/StepSubmit'
import StepInit from '../wizard/StepInit'
import { useProfile } from '@/hooks/auth'
import StepDelete from '@views/apps/document/wizard/StepDelete'

const DocumentCard = () => {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [documentId, setDocumentId] = useState('')
  const [rawData, setRawData] = useState([])
  const queryClient = useQueryClient()
  const { can } = useProfile()

  const createDocumentMutation = useMutation({
    mutationFn: async data => {
      await client.put(`/documents/${documentId}/update`, {
        status: 'pending',
        ...data
      })
    },
    onSuccess: () => {
      queryClient.invalidateQueries('documents')
    }
  })

  const handleCreateDocument = state => {
    toast.promise(
      async () => {
        await createDocumentMutation.mutateAsync({
          prefixes: state.result.filter(r => r.matched_status !== 'deleted_temp'),
          deleted_prefixes: state.deleted
        })
        setDialogOpen(false)
      },
      {
        pending: 'در حال ایجاد سند',
        success: 'سند با موفقیت ایجاد شد',
        error: {
          render({ data }) {
            return JSON.stringify(data.response.data)
          }
        }
      }
    )
  }

  const handleUpload = async file => {
    toast.promise(
      async () => {
        const data = new FormData()

        data.append('file', file[0])

        const response = await client.post('/documents/parse', data)

        setDocumentId(response.data.document.uuid)
        setRawData(response.data.prefixes)
        setDialogOpen(true)

        return { response }
      },
      {
        pending: 'در حال بارگزاری سند',
        success: {
          render({ data }) {
            return <Markdown>{data.response.data.report}</Markdown>
          }
        },
        error: {
          render({ data }) {
            return Array.isArray(data.response.data) ? data.response.data.join('\n') : 'مشکلی پیش امده است.'
          }
        }
      }
    )
  }

  return (
    <Card>
      <CardContent>
        <FileUploaderSingle
          accept={{
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
            'application/vnd.ms-excel': ['.xls']
          }}
          title='فایل نامبرینگ را اینجا رها کنید'
          multiple={false}
          onSelect={handleUpload}
        />
      </CardContent>
      <CreateDocument
        initial={{ documentId, original: rawData }}
        open={dialogOpen}
        setOpen={setDialogOpen}
        steps={[
          {
            title: 'ورود اطلاعات',
            icon: 'tabler-transfer-in',
            render: ({ state, setState }) => (
              <StepInit state={state} setState={setState} hint='سطر های زیر با موفقیت خوانده شدند.' />
            )
          },
          {
            title: 'ویرایش اطلاعات',
            icon: 'tabler-transfer-in',
            render: ({ state, setState }) => (
              <StepEdit
                state={state}
                setState={setState}
                hint='در صورتی که میخواهید پیش شماره هایی را به صورت دستی اضافه کنید، از این قسمت استفاده کنید.'
              />
            )
          },
          {
            title: 'حذف اطلاعات',
            icon: 'tabler-trash',
            render: ({ state, setState }) => (
              <StepDelete
                state={state}
                setState={setState}
                hint='برای حذف پیش شماره های موجود در سامانه آن ها را انتخاب کنید.'
              />
            )
          },
          {
            title: 'تایید اطلاعات',
            icon: 'tabler-checklist',
            render: ({ state, setState }) => <StepSubmit state={state} setState={setState} />
          }
        ]}
        onSubmit={handleCreateDocument}
      />
    </Card>
  )
}

export default DocumentCard
