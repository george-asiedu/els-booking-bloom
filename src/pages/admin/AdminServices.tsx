import { useEffect, useState } from "react";
import { LoadMore } from "@/components/LoadMore";
import { useCursorPages } from "@/hooks/useCursorPages";
import { ServiceDetails } from "@/components/admin/RowDetails";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Pencil, Trash2, Loader2, Scissors } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { servicesApi, categoriesApi, ServiceDTO } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { formatGHS } from "@/lib/currency";

type Service = ServiceDTO;

interface ServiceFormData {
  name: string;
  category: string;
  description: string;
  duration: string;
  price: string;
  promoPrice: string;
  popular: boolean;
  image?: File;
}

const emptyFormData: ServiceFormData = {
  name: "",
  category: "",
  description: "",
  duration: "",
  price: "",
  promoPrice: "",
  popular: false,
};

const AdminServices = () => {
  // The row whose details drawer is open.
  const [details, setDetails] = useState<ServiceDTO | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [formData, setFormData] = useState<ServiceFormData>(emptyFormData);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const servicesQuery = useCursorPages({
    queryKey: ["admin-services", "cursor-pages"],
    queryFn: ({ pageParam }) => servicesApi.listAllPage(pageParam),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.hasMore ? lastPage.nextCursor : undefined,
  });
  const services = servicesQuery.data?.pages.flatMap((page) => page.items);
  const isLoading = servicesQuery.isLoading;

  const { data: categories = [] } = useQuery({
    queryKey: ["admin-categories"],
    queryFn: () => categoriesApi.listAll(),
  });

  // Create a category inline from the service dialog (new studios have none yet).
  const [newCategory, setNewCategory] = useState("");
  const createCategoryMutation = useMutation({
    mutationFn: () => categoriesApi.create(newCategory.trim()),
    onSuccess: (created) => {
      queryClient.invalidateQueries({ queryKey: ["admin-categories"] });
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      setFormData((prev) => ({ ...prev, category: created.slug }));
      setNewCategory("");
      toast({ title: "Category added", description: `"${created.name}" is ready.` });
    },
    onError: (error) =>
      toast({
        variant: "destructive",
        title: "Couldn't add category",
        description: error instanceof Error ? error.message : "Please try again.",
      }),
  });

  const saveMutation = useMutation({
    mutationFn: async (data: ServiceFormData & { id?: string }) => {
      const serviceData = {
        name: data.name,
        category: data.category,
        description: data.description,
        duration: data.duration,
        price: parseFloat(data.price),
        promoPrice: data.promoPrice.trim() ? parseFloat(data.promoPrice) : null,
        popular: data.popular,
        image: data.image,
      };

      if (data.id) {
        await servicesApi.update(data.id, serviceData);
      } else {
        await servicesApi.create(serviceData);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-services"] });
      setIsDialogOpen(false);
      setEditingService(null);
      setFormData(emptyFormData);
      setSelectedImage(null);
      setImagePreview(null);
      toast({
        title: editingService ? "Service updated" : "Service created",
        description: "The service has been saved successfully.",
      });
    },
    onError: (error) => {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message,
      });
    },
  });

  const toggleActiveMutation = useMutation({
    mutationFn: async ({ id, active }: { id: string; active: boolean }) => {
      await servicesApi.update(id, { active });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-services"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await servicesApi.remove(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-services"] });
      setDeleteId(null);
      toast({
        title: "Service deleted",
        description: "The service has been removed.",
      });
    },
    onError: (error) => {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message,
      });
    },
  });

  const openCreateDialog = () => {
    setEditingService(null);
    // Start on the studio's first category; with none yet, the owner adds one
    // in the dialog before saving.
    setFormData({ ...emptyFormData, category: categories[0]?.slug ?? "" });
    setSelectedImage(null);
    setImagePreview(null);
    setIsDialogOpen(true);
  };

  const openEditDialog = (service: Service) => {
    setEditingService(service);
    setFormData({
      name: service.name,
      category: service.category,
      description: service.description,
      duration: service.duration,
      price: service.price.toString(),
      promoPrice: service.promo_price != null ? service.promo_price.toString() : "",
      popular: service.popular ?? false,
    });
    setSelectedImage(null);
    setImagePreview(service.image_url);
    setIsDialogOpen(true);
  };

  useEffect(() => () => {
    if (imagePreview?.startsWith("blob:")) URL.revokeObjectURL(imagePreview);
  }, [imagePreview]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // A service whose category doesn't exist is saved but never shown to
    // customers (the storefront lists services by active category).
    if (!categories.some((c) => c.slug === formData.category)) {
      toast({
        variant: "destructive",
        title: "Choose a category",
        description: "Pick a category for this service, or add one below.",
      });
      return;
    }
    saveMutation.mutate({
      ...formData,
      image: selectedImage ?? undefined,
      id: editingService?.id,
    });
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Services</h1>
            <p className="text-muted-foreground">What customers can book, with the price and how long it takes.</p>
          </div>
          <Button onClick={openCreateDialog} className="w-full sm:w-auto">
            <Plus className="h-4 w-4 mr-2" />
            Add service
          </Button>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : services?.length === 0 ? (
          <Card className="border-dashed">
            <CardContent className="flex flex-col items-center justify-center px-6 py-14 text-center">
              <span className="mb-4 grid h-14 w-14 place-items-center rounded-full bg-primary/10">
                <Scissors className="h-7 w-7 text-primary" />
              </span>
              <p className="font-semibold">No services yet</p>
              <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                Add what you offer, with a price and how long it takes. Customers can book it as soon as it's saved.
              </p>
              <Button className="mt-5" onClick={openCreateDialog}>
                <Plus className="mr-2 h-4 w-4" /> Add your first service
              </Button>
            </CardContent>
          </Card>
        ) : (
          <>
          {/* Phones: one card per service. */}
          <ul className="space-y-3 md:hidden">
            {services?.map((service) => (
              <li key={service.id} className="rounded-xl border bg-card p-4">
                <div className="flex items-start justify-between gap-3">
                  <button type="button" className="min-w-0 text-left" onClick={() => setDetails(service)}>
                    <p className="font-medium">{service.name}</p>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {[service.duration, service.category].filter(Boolean).join(" · ")}
                    </p>
                  </button>
                  <Switch
                    aria-label={`${service.name} bookable`}
                    checked={service.active ?? true}
                    onCheckedChange={(checked) => toggleActiveMutation.mutate({ id: service.id, active: checked })}
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <p className="font-semibold tabular-nums">
                    {service.on_promo && <span className="mr-2 text-sm font-normal text-muted-foreground line-through">{formatGHS(service.price)}</span>}
                    {formatGHS(service.on_promo ? service.promo_price : service.price)}
                    {service.popular && <Badge className="ml-2" variant="default">Popular</Badge>}
                  </p>
                  <div className="flex items-center">
                    <Button variant="ghost" size="icon" aria-label={`Edit ${service.name}`} onClick={() => openEditDialog(service)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" aria-label={`Delete ${service.name}`} onClick={() => setDeleteId(service.id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <Card className="hidden md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Popular</TableHead>
                  <TableHead>Active</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {services?.map((service) => (
                  <TableRow key={service.id} onOpen={() => setDetails(service)}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{service.name}</p>
                        <p className="text-sm text-muted-foreground line-clamp-1">
                          {service.description}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="capitalize">
                        {service.category}
                      </Badge>
                    </TableCell>
                    <TableCell>{service.duration}</TableCell>
                    <TableCell>
                      {service.on_promo ? (
                        <div className="flex items-center gap-2">
                          <span className="text-muted-foreground line-through text-sm">
                            {formatGHS(service.price)}
                          </span>
                          <span className="font-medium">{formatGHS(service.promo_price)}</span>
                          <Badge className="bg-green-600 hover:bg-green-600">Promo</Badge>
                        </div>
                      ) : (
                        <>{formatGHS(service.price)}</>
                      )}
                    </TableCell>
                    <TableCell>
                      {service.popular && <Badge variant="default">Popular</Badge>}
                    </TableCell>
                    <TableCell>
                      <Switch
                        checked={service.active ?? true}
                        onCheckedChange={(checked) =>
                          toggleActiveMutation.mutate({ id: service.id, active: checked })
                        }
                      />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => openEditDialog(service)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setDeleteId(service.id)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
          </>
        )}
        <LoadMore query={servicesQuery} />
      </div>

      {/* Create/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingService ? "Edit Service" : "Create Service"}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              {categories.length > 0 && (
                <Select
                  value={formData.category}
                  onValueChange={(value) =>
                    setFormData({ ...formData, category: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((c) => (
                      <SelectItem key={c.id} value={c.slug}>
                        {c.name}
                        {!c.active ? " (hidden)" : ""}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
              <div className="flex gap-2">
                <Input
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder={
                    categories.length
                      ? "…or add a new category"
                      : "No categories yet — add your first one"
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      if (newCategory.trim()) createCategoryMutation.mutate();
                    }
                  }}
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => createCategoryMutation.mutate()}
                  disabled={
                    !newCategory.trim() || createCategoryMutation.isPending
                  }
                >
                  {createCategoryMutation.isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    "Add"
                  )}
                </Button>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="service-image">Service image (optional)</Label>
              <Input
                id="service-image"
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0] ?? null;
                  setSelectedImage(file);
                  setImagePreview(file ? URL.createObjectURL(file) : editingService?.image_url ?? null);
                }}
              />
              {imagePreview && (
                <img src={imagePreview} alt="Service preview" className="h-32 w-full rounded-md object-cover" />
              )}
              <p className="text-xs text-muted-foreground">Upload an image to show on your public studio page. Leave empty to keep the current image.</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="duration">Duration</Label>
                <Input
                  id="duration"
                  placeholder="e.g., 1 hr"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="price">Price (GHS)</Label>
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="promoPrice">Promo price (GHS, optional)</Label>
              <Input
                id="promoPrice"
                type="number"
                step="0.01"
                min="0"
                placeholder="Leave empty for no promo"
                value={formData.promoPrice}
                onChange={(e) => setFormData({ ...formData, promoPrice: e.target.value })}
              />
              <p className="text-xs text-muted-foreground">
                When set below the price, the service shows as a promo. Loyalty
                points can't be used on promo services.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Switch
                id="popular"
                checked={formData.popular}
                onCheckedChange={(checked) => setFormData({ ...formData, popular: checked })}
              />
              <Label htmlFor="popular">Mark as popular</Label>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={saveMutation.isPending}>
                {saveMutation.isPending && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                {editingService ? "Update" : "Create"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete service</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this service? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteId && deleteMutation.mutate(deleteId)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <ServiceDetails item={details} onClose={() => setDetails(null)} />
    </AdminLayout>
  );
};

export default AdminServices;
