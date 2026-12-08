import { CaretDown, CheckCircle, WhatsappLogo } from '@phosphor-icons/react'
import { Button } from '@/components/ui/Button'
import { todayIsoDate } from '@/lib/date'
import { MESSAGE_MAX_LENGTH, serviceOptions } from './contactFormModel'
import { fieldClass, fieldProps } from './fieldStyles'
import { FormField } from './FormField'
import { useContactForm } from './useContactForm'

export function ContactForm() {
  const { serviceId, setServiceId, errors, sent, handleSubmit, clearError } = useContactForm()

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-label="Consulta de turno"
      className="grid gap-5 rounded-[2rem] bg-ivory p-6 shadow-2xl shadow-berry/10 sm:grid-cols-2 sm:p-10"
    >
      <FormField field="name" label="Nombre" error={errors.name}>
        <input
          {...fieldProps('name', errors.name)}
          type="text"
          autoComplete="name"
          placeholder="¿Cómo te llamás?"
          onChange={() => clearError('name')}
          className={fieldClass}
        />
      </FormField>

      <FormField field="serviceId" label="Servicio" error={errors.serviceId}>
        <div className="relative">
          <select
            {...fieldProps('serviceId', errors.serviceId)}
            value={serviceId}
            onChange={(event) => {
              setServiceId(event.target.value)
              clearError('serviceId')
            }}
            className={`${fieldClass} appearance-none pr-11`}
          >
            <option value="" disabled>
              Elegí una opción
            </option>
            {serviceOptions.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          <CaretDown
            size={18}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-muted"
          />
        </div>
      </FormField>

      <FormField field="date" label="Fecha del evento" error={errors.date} optional>
        <input
          {...fieldProps('date', errors.date)}
          type="date"
          min={todayIsoDate()}
          onChange={() => clearError('date')}
          className={fieldClass}
        />
      </FormField>

      <FormField field="place" label="Lugar o zona" optional>
        <input
          {...fieldProps('place')}
          type="text"
          placeholder="Ej.: salón en Villa Allende"
          className={fieldClass}
        />
      </FormField>

      <FormField
        field="message"
        label="Mensaje"
        error={errors.message}
        optional
        className="sm:col-span-2"
      >
        <textarea
          {...fieldProps('message', errors.message)}
          rows={4}
          maxLength={MESSAGE_MAX_LENGTH}
          placeholder="Contame sobre tu evento, tu vestido o el look que te imaginás."
          onChange={() => clearError('message')}
          className={`${fieldClass} resize-none`}
        />
      </FormField>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">Se abrirá WhatsApp con tu consulta lista para enviar.</p>
        <Button type="submit" size="lg" className="sm:w-auto">
          <WhatsappLogo size={22} />
          Enviar consulta
        </Button>
      </div>

      <p role="status" className="text-sm font-medium text-berry empty:hidden sm:col-span-2">
        {sent && (
          <span className="flex items-center gap-2">
            <CheckCircle size={20} weight="fill" />
            ¡Listo! Si WhatsApp no se abrió, escribime directamente desde los datos de contacto.
          </span>
        )}
      </p>
    </form>
  )
}
