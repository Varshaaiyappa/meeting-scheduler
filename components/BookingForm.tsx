'use client';

import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { Card, CardHeader, CardContent, CardTitle } from './ui/Card';
import Button from './ui/Button';
import { formatDate } from '@/lib/utils';

interface BookingFormData {
  firstName: string;
  lastName: string;
  email: string;
}

interface BookingFormProps {
  date: string;
  time: string;
  timezone: string;
  onSubmit: (data: BookingFormData) => Promise<void>;
}

export default function BookingForm({ date, time, timezone, onSubmit }: BookingFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  
  const { 
    register, 
    handleSubmit, 
    formState: { errors, isValid },
    watch
  } = useForm<BookingFormData>({
    mode: 'onChange'
  });

  const watchedFields = watch();

  const onFormSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);
    
    try {
      await onSubmit(data);
    } catch (error) {
      setSubmitError(
        error instanceof Error 
          ? error.message 
          : 'Failed to schedule meeting. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Meeting Summary Card */}
      <Card variant="outlined" className="border-indigo-200 bg-indigo-50">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg text-indigo-900">Meeting Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="font-medium text-indigo-700">Date:</span>
              <p className="text-indigo-900 mt-1">{formatDate(date)}</p>
            </div>
            <div>
              <span className="font-medium text-indigo-700">Time:</span>
              <p className="text-indigo-900 mt-1">{time}</p>
            </div>
            <div>
              <span className="font-medium text-indigo-700">Timezone:</span>
              <p className="text-indigo-900 mt-1">{timezone}</p>
            </div>
          </div>
          <div className="pt-2 border-t border-indigo-200">
            <span className="font-medium text-indigo-700">Meeting Type:</span>
            <p className="text-indigo-900 mt-1">Google Meet (link will be provided)</p>
          </div>
        </CardContent>
      </Card>

      {/* Booking Form */}
      <Card variant="elevated">
        <CardHeader>
          <CardTitle>Your Information</CardTitle>
          <p className="text-gray-600 mt-2">Please provide your details to complete the booking</p>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
            {/* Error Message */}
            {submitError && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-red-700 font-medium">Booking Failed</p>
                </div>
                <p className="text-red-600 mt-1 text-sm">{submitError}</p>
              </div>
            )}

            {/* First Name */}
            <div>
              <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                First Name <span className="text-red-500">*</span>
              </label>
              <input
                id="firstName"
                type="text"
                autoComplete="given-name"
                {...register('firstName', { 
                  required: 'First name is required',
                  minLength: { value: 2, message: 'First name must be at least 2 characters' },
                  pattern: { value: /^[A-Za-z\s]+$/, message: 'First name can only contain letters' }
                })}
                className={`w-full px-4 py-3 border rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                  errors.firstName 
                    ? 'border-red-300 focus:border-red-500 focus:ring-red-500' 
                    : watchedFields.firstName 
                    ? 'border-green-300 focus:border-indigo-500' 
                    : 'border-gray-300 focus:border-indigo-500'
                }`}
                placeholder="Enter your first name"
                aria-describedby={errors.firstName ? 'firstName-error' : undefined}
              />
              {errors.firstName && (
                <p id="firstName-error" className="mt-2 text-sm text-red-600" role="alert">
                  {errors.firstName.message}
                </p>
              )}
            </div>

            {/* Last Name */}
            <div>
              <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                Last Name <span className="text-red-500">*</span>
              </label>
              <input
                id="lastName"
                type="text"
                autoComplete="family-name"
                {...register('lastName', { 
                  required: 'Last name is required',
                  minLength: { value: 2, message: 'Last name must be at least 2 characters' },
                  pattern: { value: /^[A-Za-z\s]+$/, message: 'Last name can only contain letters' }
                })}
                className={`w-full px-4 py-3 border rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                  errors.lastName 
                    ? 'border-red-300 focus:border-red-500 focus:ring-red-500' 
                    : watchedFields.lastName 
                    ? 'border-green-300 focus:border-indigo-500' 
                    : 'border-gray-300 focus:border-indigo-500'
                }`}
                placeholder="Enter your last name"
                aria-describedby={errors.lastName ? 'lastName-error' : undefined}
              />
              {errors.lastName && (
                <p id="lastName-error" className="mt-2 text-sm text-red-600" role="alert">
                  {errors.lastName.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                {...register('email', { 
                  required: 'Email address is required',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Please enter a valid email address'
                  }
                })}
                className={`w-full px-4 py-3 border rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                  errors.email 
                    ? 'border-red-300 focus:border-red-500 focus:ring-red-500' 
                    : watchedFields.email && !errors.email
                    ? 'border-green-300 focus:border-indigo-500' 
                    : 'border-gray-300 focus:border-indigo-500'
                }`}
                placeholder="Enter your email address"
                aria-describedby={errors.email ? 'email-error' : 'email-help'}
              />
              {errors.email && (
                <p id="email-error" className="mt-2 text-sm text-red-600" role="alert">
                  {errors.email.message}
                </p>
              )}
              {!errors.email && (
                <p id="email-help" className="mt-2 text-sm text-gray-500">
                  We'll send your meeting confirmation to this email
                </p>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <Button
                type="submit"
                size="lg"
                loading={isSubmitting}
                disabled={!isValid || isSubmitting}
                className="w-full"
              >
                {isSubmitting ? 'Scheduling Meeting...' : 'Schedule Meeting'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
