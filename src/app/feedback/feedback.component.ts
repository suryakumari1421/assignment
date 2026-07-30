import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-feedback',
  templateUrl: './feedback.component.html',
  standalone: false,
  styleUrl: './feedback.component.css'
})
export class FeedbackComponent {
  feedbackForm: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder) {
    this.feedbackForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      topic: ['', Validators.required],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  submit(): void {
    this.submitted = true;
    if (this.feedbackForm.valid) {
      alert(`Thanks ${this.feedbackForm.value.name}! Your feedback has been submitted.`);
      this.feedbackForm.reset();
      this.submitted = false;
    }
  }

  get f() {
    return this.feedbackForm.controls;
  }
}
