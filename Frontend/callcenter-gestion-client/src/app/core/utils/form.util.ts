import { UntypedFormGroup, UntypedFormArray, UntypedFormControl } from '@angular/forms';
import { HttpHeaders } from '@angular/common/http';
import Swal from "sweetalert2";

export const CHECK_INPUT = (
	formulario: UntypedFormGroup | any,
	input: string,
	type: string,
	errorType: string = '',
	isSubmited: boolean = false
): boolean => {
	if (!!errorType) {
		return (
			formulario.get(input)[type] !== undefined &&
			formulario.get(input)[type] &&
			(formulario.get(input).dirty || formulario.get(input).touched || isSubmited) &&
			formulario.get(input).errors !== null &&
			formulario.get(input).errors[errorType] !== undefined &&
			formulario.get(input).errors[errorType]
		);
	}
	// console.log('CHECK_INPUT', input,type);
	return (
		formulario.get(input)[type] !== undefined &&
		formulario.get(input)[type] &&
		(formulario.get(input).dirty || formulario.get(input).touched || isSubmited)
	);
};

export const SET_HEADERS = (
	needReload: boolean = false,
	attachToken: boolean = false,
	delayRequest: boolean = false,
	showAlert: boolean = false,
	element: string = '',
	isPrivate: boolean = true
): HttpHeaders => {
	let headers = new HttpHeaders();
	if (needReload) headers = headers.set('needReload', 'true');
	if (attachToken) headers = headers.set('attachToken', 'true');
	if (delayRequest) headers = headers.set('delayRequest', 'true');
	if (showAlert) headers = headers.set('showAlert', 'true');
	if (!!element) headers = headers.set('setElement', element);
	if (!!element) headers = headers.set('setElement', element);
	if (isPrivate) headers = headers.set('isPrivate', 'true');
	return headers;
};

export const roundTo = (n: number, digits: number): number => {
	if (digits === undefined) digits = 0;
	let multiplicator = Math.pow(10, digits);
	n = parseFloat((n * multiplicator).toFixed(11));
	return Math.round(n) / multiplicator;
};

export const markGroupDirty = (formGroup: UntypedFormGroup) => {
	Object.keys(formGroup.controls).forEach((key) => {
		switch (true) {
			case formGroup.get(key) instanceof UntypedFormGroup:
				markGroupDirty(formGroup.get(key) as UntypedFormGroup);
				break;
			case formGroup.get(key) instanceof UntypedFormArray:
				markArrayDirty(formGroup.get(key) as UntypedFormArray);
				break;
			case formGroup.get(key) instanceof UntypedFormControl:
				markControlDirty(formGroup.get(key) as UntypedFormControl);
				break;
		}
	});
};

export const markArrayDirty = (formArray: UntypedFormArray) => {
	formArray.controls.forEach((control) => {
		switch (true) {
			case control instanceof UntypedFormGroup:
				markGroupDirty(control as UntypedFormGroup);
				break;
			case control instanceof UntypedFormArray:
				markArrayDirty(control as UntypedFormArray);
				break;
			case control instanceof UntypedFormControl:
				markControlDirty(control as UntypedFormControl);
				break;
		}
	});
};

export const markControlDirty = (formControl: UntypedFormControl) => {
	formControl.markAsDirty();
};


export function showErrorAlert(message: string) {
	Swal.fire({
		position: 'bottom-end',
		showConfirmButton: false,
		timer: 5000,
		html: `
      <div style="
          display: flex;
          align-items: center;
          text-align: left;
          background: #f8d7da;
          padding: 15px;
          border-radius: 8px;
          border-left: 5px solid #d9534f;
          box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);
          font-size: 16px;
          font-weight: bold;
          color: #721c24;
      ">
          <em class="swal2-icon swal2-error" style="font-size: 2.5em; margin-right: 15px;"></em>
          <div>
              <p style="margin: 0; font-size: 18px;">Se ha producido un error</p>
              <p style="font-size: 14px; margin: 5px 0 0; font-weight: normal;">${message}</p>
          </div>
      </div>
    `,
		customClass: {
			popup: 'swal2-no-background'
		}
	});
}
