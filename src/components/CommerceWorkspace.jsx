import { useState } from 'react'
import { demoConversations, demoEnquiries, demoOrders } from '../data/demoCommerceData'
import { demoListings } from '../data/demoListings'
import { DemoDataNotice, PageHeading } from './seller/WorkspacePrimitives'
import { useTranslation } from '../i18n'

function ConversationList({ onOpen, empty = false }) {
  const { t } = useTranslation()
  if (empty) {
    return (
      <>
        <PageHeading eyebrow="BUYING WORKSPACE" title="No conversations yet" description="Start a conversation from a listing or wait for a buyer’s first message." />
        <div className="workspace-actions">
          <button type="button" className="primary-button" onClick={() => onOpen('browse')}>{t('Find feed to contact a seller')}</button>
          <button type="button" className="secondary-button" onClick={() => onOpen('inbox')}>{t('Back to inbox')}</button>
        </div>
      </>
    )
  }
  return (
    <section className="seller-panel commerce-list-panel">
      <h2>{t('Conversations')}</h2>
      {demoConversations.slice(0, 2).map((thread) => (
        <div className="inventory-row" key={thread.id}>
          <div><strong>{thread.initials} · {t(thread.name)}</strong><span>{t(thread.listing)} · {t(thread.preview)}</span></div>
          <span className="record-status">{thread.id === 'priya' ? `10:11 AM · ${t('New')}` : t('Yesterday')}</span>
          <button type="button" className="secondary-button compact" onClick={() => onOpen(thread.id)}>{t('Open')}</button>
        </div>
      ))}
    </section>
  )
}

function ChatView({ thread, messages, onSend, onListing, onEnquiry }) {
  const { t } = useTranslation()
  const [text, setText] = useState('')
  return (
    <div className="commerce-chat-layout">
      <section className="seller-panel commerce-thread-list">
        <h2>{t('Conversations')}</h2>
        {demoConversations.slice(0, 2).map((item) => (
          <button type="button" className="thread-select" key={item.id} onClick={() => onSend(null, item.id)}>
            <strong>{item.initials} · {t(item.name)}</strong><span>{t(item.listing)} · {t(item.preview)}</span>
          </button>
        ))}
      </section>
      <div className="commerce-chat-column">
        <section className="seller-panel related-listing">
          <h2>{t('Related listing')}</h2>
          <div className="inventory-row">
            <div><strong>{t(thread.listing)} · {thread.id === 'priya' ? '₹27/kg' : t('Demo listing')}</strong><span>{t('Pickup details to be confirmed in messages.')}</span></div>
            <button type="button" className="secondary-button compact" onClick={onListing}>{t('View listing')}</button>
          </div>
        </section>
        <section className="seller-panel chat-panel">
          <h2>{thread.initials} · {thread.name}</h2>
          <p>{t(thread.seller)} · {t('Listing conversation')}</p>
          <div className="chat-messages">
            {messages.map((message, index) => (
              <div className={message.sender === 'You' ? 'chat-bubble own' : 'chat-bubble'} key={`${message.sender}-${index}`}>
                <span>{t(message.text)}</span><small>{t(message.sender)}</small>
              </div>
            ))}
          </div>
          <form className="chat-composer" onSubmit={(event) => {
            event.preventDefault()
            const value = text.trim()
            if (!value) return
            onSend(value, thread.id)
            setText('')
          }}>
            <label htmlFor="chat-message">{t('Message')}</label>
            <div><input id="chat-message" value={text} onChange={(event) => setText(event.target.value)} placeholder={t('Type a message...')} /><button className="primary-button" type="submit">{t('Send')}</button></div>
          </form>
        </section>
        <button type="button" className="secondary-button" onClick={onEnquiry}>{t('Send Enquiry')}</button>
      </div>
    </div>
  )
}

function EnquiryForm({ listing, onSubmit, onBack }) {
  const { t } = useTranslation()
  return (
    <>
      <PageHeading eyebrow="BUYING WORKSPACE" title="Send an enquiry" description="Ask the seller to confirm your quantity and proposed price." />
      <form className="seller-form-panel enquiry-form" onSubmit={(event) => { event.preventDefault(); onSubmit(new FormData(event.currentTarget)) }}>
        <h2>{t(listing.name)} · {t(listing.seller)}</h2>
        <div className="seller-fields-grid">
          <label className="seller-form-field"><span>{t('Requested quantity (kg)')}</span><input name="quantity" type="number" min="1" defaultValue="50" required /></label>
          <label className="seller-form-field"><span>{t('Proposed price per kg')}</span><input name="price" type="number" min="1" defaultValue={listing.price.match(/\d+/)?.[0]} required /></label>
          <label className="seller-form-field"><span>{t('Pickup or delivery')}</span><select name="pickup" defaultValue="pickup"><option value="pickup">{t('Buyer pickup')}</option><option value="delivery">{t('Discuss delivery with seller')}</option></select></label>
          <label className="seller-form-field"><span>{t('Message · optional')}</span><input name="message" defaultValue={t('Can I collect my feed on Friday morning?')} /></label>
        </div>
        <div className="workspace-actions">
          <button type="submit" className="primary-button">{t('Submit enquiry')}</button>
          <button type="button" className="secondary-button" onClick={onBack}>{t('Back to listing')}</button>
        </div>
      </form>
      <DemoDataNotice>{t('This form is a local demo. It does not send an enquiry to a real seller.')}</DemoDataNotice>
    </>
  )
}

function CommerceWorkspace({ mode, activeNav, onNavigate, listing: requestedListing }) {
  const { t } = useTranslation()
  const [view, setView] = useState(activeNav.startsWith('Enquiry:') ? 'enquiry' : activeNav.startsWith('Chat:') ? 'chat' : activeNav === 'Messages' ? 'inbox' : activeNav === 'Buyer Enquiries' ? 'buyer-enquiries' : activeNav === 'My Enquiries' ? 'enquiries' : 'orders')
  const [threadId, setThreadId] = useState(() => activeNav.startsWith('Chat:') ? activeNav.slice('Chat:'.length) : 'priya')
  const [messages, setMessages] = useState(() => Object.fromEntries(demoConversations.map((thread) => [thread.id, thread.messages])))
  const [enquiries, setEnquiries] = useState(demoEnquiries)
  const [selectedOrderId, setSelectedOrderId] = useState('PF-1048')
  const [emptyInbox, setEmptyInbox] = useState(false)
  const [emptyEnquiries, setEmptyEnquiries] = useState(false)
  const [emptyOrders, setEmptyOrders] = useState(false)
  const [responseStatus, setResponseStatus] = useState('')
  const thread = demoConversations.find((item) => item.id === threadId) ?? demoConversations[0]
  const threadListingId = thread.id === 'kisan' ? 'moth-bean' : thread.id === 'sharma' ? 'wheat-straw' : 'bajra'
  const listing = requestedListing ?? demoListings.find((item) => item.id === threadListingId)
  const selectedOrder = demoOrders.find((order) => order.id === selectedOrderId) ?? demoOrders[0]
  const eyebrow = mode === 'Selling' ? 'SELLING WORKSPACE' : 'BUYING WORKSPACE'
  const sendMessage = (value, id = threadId) => {
    if (value === null) {
      setThreadId(id)
      setView('chat')
      return
    }
    setMessages((current) => ({ ...current, [id]: [...(current[id] ?? []), { sender: 'You', text: value }] }))
  }
  const submitEnquiry = (formData) => {
    setEnquiries((current) => [{
      id: `PF-E${Date.now().toString().slice(-3)}`,
      listing: listing.name,
      person: listing.seller,
      quantity: Number(formData.get('quantity')),
      price: Number(formData.get('price')),
      status: 'Pending',
      location: listing.location,
    }, ...current])
    setView('enquiry-sent')
  }

  if (view === 'inbox') {
    return (
      <>
        <PageHeading eyebrow={eyebrow} title="Messages" description={mode === 'Selling' ? 'Reply to buyers without leaving the selling workspace.' : 'Keep conversations organized by feed listing.'} />
        <ConversationList onOpen={(id) => {
          if (id === 'browse') onNavigate('Find Feed')
          else if (id === 'inbox') setEmptyInbox(false)
          else if (id === 'empty') setEmptyInbox(true)
          else { setThreadId(id); setView('chat') }
        }} empty={emptyInbox} />
        {!emptyInbox && <button type="button" className="secondary-button preview-empty" onClick={() => setEmptyInbox(true)}>{t('Preview empty inbox')}</button>}
      </>
    )
  }

  if (view === 'chat') {
    return (
      <>
        <PageHeading eyebrow={eyebrow} title={`${t('Chat with')} ${t(thread.name)}`} description={`${t(thread.seller)} · ${t(thread.listing)} ${t('from')} ${t(listing.location)}.`} />
        <ChatView
          thread={thread}
          messages={messages[thread.id] ?? []}
          onSend={sendMessage}
          onListing={() => onNavigate(`Listing:${thread.id === 'priya' ? 'bajra' : thread.id === 'kisan' ? 'moth-bean' : 'wheat-straw'}`)}
          onEnquiry={() => setView('enquiry')}
        />
      </>
    )
  }

  if (view === 'enquiry') {
    return <EnquiryForm listing={listing} onSubmit={submitEnquiry} onBack={() => onNavigate(`Listing:${listing.id}`)} />
  }

  if (view === 'enquiry-sent') {
    return (
      <>
        <PageHeading eyebrow={eyebrow} title="Enquiry sent" description="The seller can respond to your request in Messages." />
        <DemoDataNotice><><strong>{t('Awaiting seller response')}</strong>{' '}{t('You can keep comparing feed while you wait.')}</></DemoDataNotice>
        <div className="workspace-actions">
          <button type="button" className="primary-button" onClick={() => setView('enquiries')}>{t('View My Enquiries')}</button>
          <button type="button" className="secondary-button" onClick={() => { setThreadId('priya'); setView('chat') }}>{t('Back to chat')}</button>
        </div>
      </>
    )
  }

  if (view === 'enquiries') {
    return (
      <>
        <PageHeading eyebrow={eyebrow} title="My Enquiries" description="See what you requested, what the seller proposed, and where to follow up." />
        <section className="seller-panel commerce-list-panel">
          <h2>{t('Open and past enquiries')}</h2>
          {enquiries.map((item) => (
            <div className="inventory-row" key={item.id}>
              <div><strong>{t(item.listing)} · {t(item.person)}</strong><span>{item.quantity} {t('kg')} · ₹{item.price}/{t('kg')} {t('proposed')}</span></div>
              <span className="record-status">{t(item.status)}</span>
              <button type="button" className="secondary-button compact" onClick={() => { setThreadId(item.listing === 'Moth Bean' ? 'kisan' : 'priya'); setView('chat') }}>{t('Message')}</button>
            </div>
          ))}
        </section>
        <button type="button" className="secondary-button preview-empty" onClick={() => onNavigate('Find Feed')}>{t('Find more feed')}</button>
      </>
    )
  }

  if (view === 'buyer-enquiries') {
    if (emptyEnquiries) {
      return (
        <>
          <PageHeading eyebrow={eyebrow} title="No buyer enquiries yet" description="New requests will appear here when someone enquires about a listing." />
          <button type="button" className="primary-button" onClick={() => onNavigate('My Listings')}>{t('View My Listings')}</button>
        </>
      )
    }
    return (
      <>
        <PageHeading eyebrow={eyebrow} title="Buyer Enquiries" description="Review requests for your listings. Accept, decline or ask the buyer a question." />
        <section className="seller-panel commerce-list-panel">
          <h2>{t('Needs a response')}</h2>
          {enquiries.filter((item) => item.status === 'Pending').map((item) => (
            <div className="inventory-row" key={item.id}>
              <div><strong>{t('Priya Meena')} · {t(item.listing)}</strong><span>{item.quantity} {t('kg')} {t('at')} ₹{item.price}/{t('kg')} · {t(item.location)} · 12 {t('June')}</span></div>
              <span className="record-status">{t('Pending')}</span>
              <button type="button" className="secondary-button compact" onClick={() => { setThreadId('priya'); setView('chat') }}>{t('Message')}</button>
            </div>
          ))}
        </section>
        <div className="workspace-actions">
          <button type="button" className="primary-button" onClick={() => { setResponseStatus('accepted'); setView('response') }}>{t('Accept')}</button>
          <button type="button" className="secondary-button" onClick={() => { setResponseStatus('declined'); setView('response') }}>{t('Decline')}</button>
          <button type="button" className="secondary-button" onClick={() => setEmptyEnquiries(true)}>{t('Preview no enquiries')}</button>
        </div>
      </>
    )
  }

  if (view === 'response') {
    const accepted = responseStatus === 'accepted'
    return (
      <>
        <PageHeading eyebrow={eyebrow} title={`${t('Enquiry')} ${t(accepted ? 'accepted' : 'declined')}`} description={t(accepted ? 'Confirm collection details in Messages.' : 'The buyer can see that you declined the request.')} />
        {accepted && <DemoDataNotice>{t('Bajra')} · 50 {t('kg')} {t('at')} ₹27/{t('kg')}. {t('Buyer')}: {t('Priya Meena')} · ₹1,350 {t('total before any delivery charge')}.</DemoDataNotice>}
        <div className="workspace-actions">
          {!accepted && <button type="button" className="primary-button" onClick={() => onNavigate('Buyer Enquiries')}>{t('Return to enquiries')}</button>}
          <button type="button" className="secondary-button" onClick={() => { setThreadId('priya'); setView('chat') }}>{t('Message buyer')}</button>
          {accepted && <button type="button" className="secondary-button" onClick={() => { setView('orders'); onNavigate('Orders') }}>{t('View orders')}</button>}
        </div>
      </>
    )
  }

  if (view === 'orders') {
    if (emptyOrders) {
      return (
        <>
          <PageHeading eyebrow={eyebrow} title={t('No orders yet')} description={t('Once an enquiry is confirmed, you’ll see the order here.')} />
          <div className="workspace-actions"><button type="button" className="primary-button" onClick={() => onNavigate('Find Feed')}>{t('Find feed')}</button><button type="button" className="secondary-button" onClick={() => setEmptyOrders(false)}>{t('Back to orders')}</button></div>
        </>
      )
    }
    return (
      <>
        <PageHeading eyebrow={eyebrow} title={t(mode === 'Selling' ? 'Orders' : 'My Purchases')} description={t('Track orders from confirmation to pickup.')} />
        <section className="seller-panel commerce-list-panel">
          <h2>{t('Current and past orders')}</h2>
          {demoOrders.map((order) => (
            <div className="inventory-row" key={order.id}>
              <div><strong>{order.id} · {t(order.listing)}</strong><span>{order.quantity} {t('kg')} × ₹{order.price}/{t('kg')} · ₹{order.total} · {t(order.location)}</span></div>
              <span className="record-status">{t(order.status)}</span>
              {order.status === 'Confirmed' && <button type="button" className="secondary-button compact" onClick={() => { setSelectedOrderId(order.id); setView('order') }}>{t('View order')}</button>}
              {order.status === 'Pending' && <button type="button" className="secondary-button compact" onClick={() => { setThreadId('priya'); setView('chat') }}>{t('View enquiry')}</button>}
            </div>
          ))}
        </section>
        <button type="button" className="secondary-button preview-empty" onClick={() => setEmptyOrders(true)}>{t('View orders without activity')}</button>
      </>
    )
  }

  if (view === 'order') {
    return (
      <>
        <PageHeading eyebrow={eyebrow} title={`${t('Order')} ${selectedOrder.id}`} description={t('Confirmed order · Example only. No real money can move in this prototype.')} />
        <section className="seller-panel commerce-list-panel">
          <h2>{t('Order summary')}</h2>
          <div className="inventory-row"><div><strong>{t(selectedOrder.listing)}</strong><span>{selectedOrder.quantity} {t('kg')} × ₹{selectedOrder.price}/{t('kg')} · ₹{selectedOrder.total} {t('total')}</span></div><span className="record-status">{t(selectedOrder.status)}</span></div>
          <div className="inventory-row"><div><strong>{t('Seller')}</strong><span>{t(selectedOrder.seller)} · {t(selectedOrder.location)}, {t('Jaipur district')}</span></div></div>
          <div className="inventory-row"><div><strong>{t('Collection')}</strong><span>{t('Buyer pickup')} · {t('Arrange timing by message')}</span></div><button type="button" className="secondary-button compact" onClick={() => { setThreadId('priya'); setView('chat') }}>{t('Contact seller')}</button></div>
          <div className="inventory-row"><div><strong>{t('Payment method')}</strong><span>{t('Gateway to be selected when available')}</span></div><span className="record-status">{t('Not paid')}</span></div>
        </section>
        <div className="workspace-actions"><button type="button" className="primary-button" onClick={() => setView('payment-complete')}>{t('Demo Payment')}</button><button type="button" className="secondary-button" onClick={() => { setView('orders'); onNavigate(mode === 'Selling' ? 'Orders' : 'My Purchases') }}>{t('Back to orders')}</button></div>
      </>
    )
  }

  return (
    <>
      <PageHeading eyebrow={eyebrow} title={t('Demo payment complete')} description={t('No funds were collected or transferred.')} />
      <DemoDataNotice>{t('Payment status')} · {t('Demo only')} · {selectedOrder.id} · ₹{selectedOrder.total} {t('example total')}.</DemoDataNotice>
      <button type="button" className="primary-button preview-empty" onClick={() => { setView('orders'); onNavigate(mode === 'Selling' ? 'Orders' : 'My Purchases') }}>{t('Return to orders')}</button>
    </>
  )
}

export default CommerceWorkspace
