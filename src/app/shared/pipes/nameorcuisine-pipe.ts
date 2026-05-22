import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'nameorcuisine',
  standalone: true,
})
export class NameorcuisinePipe implements PipeTransform {
  transform(value: any[] | null | undefined, searchTerm: string | null | undefined): any[] {
    if (!Array.isArray(value)) {
      return [];
    }

    const normalizedSearchTerm = (searchTerm ?? '').trim().toLowerCase();

    if (!normalizedSearchTerm) {
      return value;
    }

    return value.filter((chef) => {
      const chefName = String(chef?.name ?? '').toLowerCase();
      const chefCuisine = String(chef?.cuisine ?? '').toLowerCase();

      return chefName.includes(normalizedSearchTerm) || chefCuisine.includes(normalizedSearchTerm);
    });
  }

}
