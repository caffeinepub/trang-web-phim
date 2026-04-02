import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Plus, Trash2, Loader2 } from 'lucide-react';
import { useAddMovie, useStreamingSites } from '../hooks/useQueries';
import { toast } from 'sonner';
import type { StreamingLink } from '../backend';

interface MovieFormData {
  title: string;
  year: number;
  synopsis: string;
  cast: string;
  posterUrl: string;
  trailerUrl: string;
  quality: string;
  source: string;
}

export function ManualMovieForm() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<MovieFormData>();
  const [streamingLinks, setStreamingLinks] = useState<StreamingLink[]>([]);
  const addMovieMutation = useAddMovie();
  const { data: streamingSites } = useStreamingSites();

  const addStreamingLink = () => {
    setStreamingLinks([...streamingLinks, { siteName: '', url: '', quality: '720p' }]);
  };

  const removeStreamingLink = (index: number) => {
    setStreamingLinks(streamingLinks.filter((_, i) => i !== index));
  };

  const updateStreamingLink = (index: number, field: keyof StreamingLink, value: string) => {
    const updated = [...streamingLinks];
    updated[index] = { ...updated[index], [field]: value };
    setStreamingLinks(updated);
  };

  const onSubmit = async (data: MovieFormData) => {
    try {
      await addMovieMutation.mutateAsync({
        ...data,
        streamingLinks,
      });
      toast.success('Phim đã được thêm thành công!');
      reset();
      setStreamingLinks([]);
    } catch (error) {
      toast.error('Không thể thêm phim. Vui lòng thử lại.');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="title">Tên Phim *</Label>
          <Input
            id="title"
            {...register('title', { required: 'Tên phim là bắt buộc' })}
            placeholder="Nhập tên phim"
          />
          {errors.title && (
            <p className="text-sm text-destructive">{errors.title.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="year">Năm Phát Hành *</Label>
          <Input
            id="year"
            type="number"
            {...register('year', { 
              required: 'Năm phát hành là bắt buộc',
              min: { value: 1900, message: 'Năm phải từ 1900 trở lên' },
              max: { value: new Date().getFullYear() + 2, message: 'Năm không hợp lệ' }
            })}
            placeholder="2024"
          />
          {errors.year && (
            <p className="text-sm text-destructive">{errors.year.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="synopsis">Mô Tả Phim *</Label>
        <Textarea
          id="synopsis"
          {...register('synopsis', { required: 'Mô tả phim là bắt buộc' })}
          placeholder="Nhập mô tả nội dung phim"
          rows={4}
        />
        {errors.synopsis && (
          <p className="text-sm text-destructive">{errors.synopsis.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="cast">Diễn Viên</Label>
        <Input
          id="cast"
          {...register('cast')}
          placeholder="Tên diễn viên, cách nhau bằng dấu phẩy"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="posterUrl">URL Poster *</Label>
          <Input
            id="posterUrl"
            {...register('posterUrl', { required: 'URL poster là bắt buộc' })}
            placeholder="https://example.com/poster.jpg"
          />
          {errors.posterUrl && (
            <p className="text-sm text-destructive">{errors.posterUrl.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="trailerUrl">URL Trailer/Tập Đầu</Label>
          <Input
            id="trailerUrl"
            {...register('trailerUrl')}
            placeholder="https://youtube.com/watch?v=..."
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="quality">Chất Lượng *</Label>
          <Select
            onValueChange={(value) => {
              const input = document.getElementById('quality') as HTMLInputElement;
              if (input) input.value = value;
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder="Chọn chất lượng" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="720p">720p</SelectItem>
              <SelectItem value="1080p">1080p</SelectItem>
              <SelectItem value="4K">4K</SelectItem>
            </SelectContent>
          </Select>
          <input type="hidden" id="quality" {...register('quality', { required: 'Chất lượng là bắt buộc' })} />
          {errors.quality && (
            <p className="text-sm text-destructive">{errors.quality.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="source">Nguồn *</Label>
          <Input
            id="source"
            {...register('source', { required: 'Nguồn là bắt buộc' })}
            placeholder="PhimMoi, TVPhim, etc."
          />
          {errors.source && (
            <p className="text-sm text-destructive">{errors.source.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label>Liên Kết Xem Phim</Label>
          <Button type="button" variant="outline" size="sm" onClick={addStreamingLink}>
            <Plus className="w-4 h-4 mr-2" />
            Thêm Liên Kết
          </Button>
        </div>

        {streamingLinks.map((link, index) => (
          <Card key={index}>
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Tên Trang</Label>
                  <Select
                    value={link.siteName}
                    onValueChange={(value) => updateStreamingLink(index, 'siteName', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn trang" />
                    </SelectTrigger>
                    <SelectContent>
                      {streamingSites?.map((site) => (
                        <SelectItem key={site.name} value={site.name}>
                          {site.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>URL</Label>
                  <Input
                    value={link.url}
                    onChange={(e) => updateStreamingLink(index, 'url', e.target.value)}
                    placeholder="https://..."
                  />
                </div>

                <div className="space-y-2">
                  <Label>Chất Lượng</Label>
                  <div className="flex gap-2">
                    <Select
                      value={link.quality}
                      onValueChange={(value) => updateStreamingLink(index, 'quality', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="720p">720p</SelectItem>
                        <SelectItem value="1080p">1080p</SelectItem>
                        <SelectItem value="4K">4K</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      onClick={() => removeStreamingLink(index)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Button type="submit" disabled={addMovieMutation.isPending} className="w-full">
        {addMovieMutation.isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
        Thêm Phim
      </Button>
    </form>
  );
}
