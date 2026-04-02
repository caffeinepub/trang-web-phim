import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Plus, Upload } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';
import { ManualMovieForm } from '../components/ManualMovieForm';
import { BulkImportForm } from '../components/BulkImportForm';
import { MovieListAdmin } from '../components/MovieListAdmin';

export function AdminPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('add');

  return (
    <div className="container py-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-4xl font-bold">Quản Lý Phim</h1>
          <p className="text-muted-foreground mt-2">
            Thêm và quản lý dữ liệu phim từ các trang Việt Nam
          </p>
        </div>
        <Button variant="outline" onClick={() => navigate({ to: '/' })}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Quay lại
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="add" className="flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Thêm Phim
          </TabsTrigger>
          <TabsTrigger value="bulk" className="flex items-center gap-2">
            <Upload className="w-4 h-4" />
            Nhập Hàng Loạt
          </TabsTrigger>
          <TabsTrigger value="list">
            Danh Sách Phim
          </TabsTrigger>
        </TabsList>

        <TabsContent value="add" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Thêm Phim Mới</CardTitle>
              <CardDescription>
                Nhập thông tin phim từ các trang phim Việt Nam. Chỉ phim có chất lượng 720p trở lên mới được chấp nhận.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ManualMovieForm />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="bulk" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Nhập Dữ Liệu Hàng Loạt</CardTitle>
              <CardDescription>
                Nhập nhiều phim cùng lúc bằng cách dán dữ liệu JSON. Định dạng phải khớp với cấu trúc dữ liệu phim.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <BulkImportForm />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="list" className="space-y-6">
          <MovieListAdmin />
        </TabsContent>
      </Tabs>
    </div>
  );
}
