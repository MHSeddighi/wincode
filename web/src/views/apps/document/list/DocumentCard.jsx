'use client'

import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'

import FileUploaderSingle from '@/components/FileUploaderSingle'

const DocumentCard = () => {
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
        />
      </CardContent>
    </Card>
  )
}

export default DocumentCard
