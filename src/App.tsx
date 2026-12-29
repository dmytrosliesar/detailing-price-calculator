import { CarClassPicker } from './components/CarClassPicker'
import { useState } from 'react'
import { CAR_CLASSES, MAIN_SERVICES, EXTRA_SERVICES, SERVICES } from './data/services'
import './App.css'
import { ServicePicker } from './components/ServicePicker'
import { calculatePrice } from './utils/calculatePrice'
import { QuoteSummary } from './components/QuoteSummary'
import type { LeadFormValues, SavedLead, CarClassId } from './types'
import { saveLead } from './utils/saveLead'
import { capitalizeName } from './utils/capitalizeName'
import { SuccessScreen } from './components/SuccessScreen'
import { LeadModal } from './components/LeadModal'


function App() {
  const [selectedCarClassId, setSelectedCarClassId] = useState<CarClassId | null>(null)
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([])
  const [selectedExtraServiceIds, setSelectedExtraServiceIds] = useState<string[]>([])
  const [submittedLead, setSubmittedLead] = useState<SavedLead | null>(null)
  const [isLeadFormOpen, setIsLeadFormOpen] = useState(false)


  function openLeadForm() {
    setIsLeadFormOpen(true)
  }

  function closeLeadForm() {
    setIsLeadFormOpen(false)
  }

  function toggleService(id: string) {
    setSelectedServiceIds(currentIds => {
      if (currentIds.includes(id)) {
        return currentIds.filter(serviceId => serviceId !== id)
      }
      return [...currentIds, id]
    })
  }

  function toggleExtraService(id: string) {
    setSelectedExtraServiceIds(currentIds => {
      if (currentIds.includes(id)) {
        return currentIds.filter(serviceId => serviceId !== id)
      }
      return [...currentIds, id]
    })
  }

  function handleLeadSubmit(values: LeadFormValues) {
    if (quote === null) {
      return
    }

    const lead: SavedLead = {
      name: capitalizeName(values.name),
      phone: values.phone,
      comment: values.comment,
      createdAt: new Date().toISOString(),
      quote,
    }

    saveLead(lead)
    setSubmittedLead(lead)
  }

  function handleReset() {
    setSubmittedLead(null)
    setSelectedCarClassId(null)
    setSelectedServiceIds([])
    setSelectedExtraServiceIds([])
    setIsLeadFormOpen(false)
  }


  const selectedCarClass =
    CAR_CLASSES.find(carClass => carClass.id === selectedCarClassId) ?? null

  const quote = calculatePrice(
    selectedCarClass,
    selectedServiceIds,
    selectedExtraServiceIds,
    SERVICES,
  )

  if (submittedLead !== null) {
    return (
      <main className='page'>
        <header className='header'>
          <h1>Detailing Studio</h1>
          <p>Заявку збережено. Можете створити нове замовлення</p>
        </header>
        <SuccessScreen lead={submittedLead} onReset={handleReset} />
      </main>
    )
  }


  return (
    <main className='page'>
      <header className='header'>
        <h1>Detailing Studio</h1>
        <p>Оберіть авто і послуги - ціна порахується автоматично</p>
      </header>
      {quote === null && (
        <div className="mobileStatus">
          <p className="mobileHint">
            Оберіть клас авто і хоча б одну основну послугу
          </p>
        </div>
      )}
      <div className="layout">
        <div className="choices">
          <CarClassPicker
            carClasses={CAR_CLASSES}
            selectedId={selectedCarClassId}
            onSelect={setSelectedCarClassId}
          />
          <ServicePicker
            title="Основні послуги"
            services={MAIN_SERVICES}
            selectedIds={selectedServiceIds}
            onToggle={toggleService}
          />
          <ServicePicker
            title="Додаткові послуги"
            services={EXTRA_SERVICES}
            selectedIds={selectedExtraServiceIds}
            onToggle={toggleExtraService}
          />
        </div>
        <QuoteSummary quote={quote} onOpenForm={openLeadForm} />
      </div>
      {quote !== null && isLeadFormOpen && (
        <LeadModal
          total={quote.total}
          onClose={closeLeadForm}
          onSubmit={handleLeadSubmit}
        />
      )}
    </main>
  )
}

export default App;