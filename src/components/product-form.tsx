'use client';

import { useFormState } from 'react-dom';
import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Sparkles, Loader2 } from 'lucide-react';

import { enhanceProductDescriptionAction, type FormState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import type { Product } from '@/lib/types';


const productSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),
  type: z.enum(['Dark', 'Milk', 'White', 'Sugar-Free', 'Vegan']),
  price: z.coerce.number().min(1, 'Price must be greater than 0'),
  quantity: z.coerce.number().int().min(0, 'Quantity cannot be negative'),
  cocoaPercentage: z.coerce.number().optional(),
  ingredients: z.string().min(5, 'Please list at least one ingredient'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  promotionalMessage: z.string().optional(),
});

type ProductFormData = z.infer<typeof productSchema>;

const initialState: FormState = {
  message: '',
  enhancedData: null,
};

export function ProductForm({ product }: { product?: Product }) {
  const [state, formAction] = useFormState(enhanceProductDescriptionAction, initialState);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting: isFormSubmitting },
    watch,
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: product?.name || '',
      type: product?.type || 'Milk',
      price: product?.price || 0,
      quantity: product?.quantity || 0,
      cocoaPercentage: product?.cocoaPercentage,
      ingredients: product?.ingredients.join(', ') || '',
      description: product?.description || '',
    },
  });
  
  const currentName = watch('name');
  const currentDescription = watch('description');
  const currentType = watch('type');
  const currentIngredients = watch('ingredients');

  useEffect(() => {
    if (state.message) {
      if(state.enhancedData) {
        toast({ title: "AI Enhancement Complete", description: state.message });
      } else {
        toast({ title: "AI Enhancement Failed", description: state.message, variant: "destructive" });
      }
    }
    if (state.enhancedData) {
      setValue('name', state.enhancedData.enhancedTitle, { shouldValidate: true });
      setValue('description', state.enhancedData.enhancedDescription, { shouldValidate: true });
      setValue('promotionalMessage', state.enhancedData.promotionalMessage, { shouldValidate: true });
    }
  }, [state, setValue, toast]);

  const onFinalSubmit = (data: ProductFormData) => {
    console.log('Final product data submitted:', data);
    toast({ title: 'Product Saved!', description: 'Your chocolate has been saved successfully.' });
  };
  
  return (
    <form onSubmit={handleSubmit(onFinalSubmit)}>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Product Details</CardTitle>
          <CardDescription>
            Describe your chocolate. Use the AI enhancer for a little marketing magic!
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6">
          <div className="grid gap-2">
            <Label htmlFor="name">Product Name</Label>
            <Input id="name" {...register('name')} />
            {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="type">Chocolate Type</Label>
              <Controller
                control={control}
                name="type"
                render={({ field }) => (
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <SelectTrigger id="type">
                      <SelectValue placeholder="Select a type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Dark">Dark</SelectItem>
                      <SelectItem value="Milk">Milk</SelectItem>
                      <SelectItem value="White">White</SelectItem>
                      <SelectItem value="Sugar-Free">Sugar-Free</SelectItem>
                      <SelectItem value="Vegan">Vegan</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.type && <p className="text-sm text-destructive">{errors.type.message}</p>}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="cocoa">Cocoa % (Optional)</Label>
              <Input id="cocoa" type="number" {...register('cocoaPercentage')} />
              {errors.cocoaPercentage && <p className="text-sm text-destructive">{errors.cocoaPercentage.message}</p>}
            </div>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="price">Price (INR)</Label>
              <Input id="price" type="number" step="0.01" {...register('price')} />
              {errors.price && <p className="text-sm text-destructive">{errors.price.message}</p>}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="quantity">Available Quantity</Label>
              <Input id="quantity" type="number" {...register('quantity')} />
              {errors.quantity && <p className="text-sm text-destructive">{errors.quantity.message}</p>}
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="ingredients">Ingredients</Label>
            <Input id="ingredients" placeholder="Cocoa beans, sugar, cocoa butter..." {...register('ingredients')} />
             <p className="text-xs text-muted-foreground">Please provide a comma-separated list.</p>
            {errors.ingredients && <p className="text-sm text-destructive">{errors.ingredients.message}</p>}
          </div>
          
          <div className="grid gap-2 relative">
             <div className="flex justify-between items-center">
                <Label htmlFor="description">Description</Label>
                 <form action={formAction}>
                    <input type="hidden" name="name" value={currentName} />
                    <input type="hidden" name="description" value={currentDescription} />
                    <input type="hidden" name="type" value={currentType} />
                    <input type="hidden" name="ingredients" value={currentIngredients} />
                    <EnhanceButton />
                 </form>
             </div>
            <Textarea id="description" rows={5} {...register('description')} />
            {errors.description && <p className="text-sm text-destructive">{errors.description.message}</p>}
          </div>

          {watch('promotionalMessage') && (
            <div className="grid gap-2 p-4 bg-accent/10 border border-accent/20 rounded-lg">
              <Label htmlFor="promotionalMessage">AI Promotional Message</Label>
              <Textarea id="promotionalMessage" rows={2} {...register('promotionalMessage')} className="bg-background" />
            </div>
          )}

        </CardContent>
        <CardFooter>
          <Button type="submit" disabled={isFormSubmitting} className="w-full">
            {isFormSubmitting ? "Saving..." : "Save Product"}
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}

function EnhanceButton() {
    // This hook is not available in the provided code so this is commented out
    // const { pending } = useFormStatus();

    const pending = false;
    
    return (
        <Button type="submit" variant="ghost" size="sm" disabled={pending}>
            {pending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
                <Sparkles className="mr-2 h-4 w-4 text-accent" />
            )}
            Enhance with AI
        </Button>
    )
}
