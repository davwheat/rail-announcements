import Layout from '@components/Layout'
import NavBar from '@components/NavBar'
import Disclaimers from '@components/Disclaimers'
import CardLink from '@components/CardLink'
import SavedAnnouncementLoader from '@components/SavedAnnouncementLoader'

import RailSymbol from '@assets/rail-symbol-2/white-on-red-inset.svg'
import DkFlag from '@twemoji/svg/1f1e9-1f1f0.svg'
import MegaphoneIcon from 'mdi-react/MegaphoneOutlineIcon'

import Link from 'next/link'
import Breakpoints from '@data/breakpoints'
import { Fragment } from 'react'

function Badge({ background, children }: { background: string; children: React.ReactNode }) {
  return (
    <span
      css={{
        textTransform: 'uppercase',
        display: 'inline-block',
        padding: '3px 6px',
        paddingTop: 5,
        borderRadius: 4,
        background,
        fontSize: '0.75em',
        lineHeight: 1,
        transform: 'translateY(-2px)',
        marginRight: 8,
      }}
    >
      {children}
    </span>
  )
}

// Remember to set up in `useSavedAnnouncementApiLoader`!
const Systems = [
  {
    groupTitle: 'Rolling stock',
    systems: [
      { title: 'SN/SE Bombardier Xstar', url: '/rolling-stock/bombardier-xstar' },
      { title: 'Class 700/707/717', url: '/rolling-stock/class-700-707-717' },
      { title: 'LNER Azuma', url: '/rolling-stock/lner-azuma' },
      { title: 'First Great Western TrainFX', url: '/rolling-stock/fgw-trainfx', beta: true },
      { title: 'Northern TrainFX', url: '/rolling-stock/northern-trainfx', beta: true },
      { title: 'Transport for Wales TrainFX', url: '/rolling-stock/tfw-trainfx' },
      { title: 'Transport for Wales Televic', url: '/rolling-stock/tfw-televic' },
      { title: 'TfL Jubilee Line', url: '/rolling-stock/tfl/jubilee-line' },
      { title: 'TfL Northern Line', url: '/rolling-stock/tfl/northern-line' },
      { title: 'TfL Elizabeth Line', url: '/rolling-stock/tfl/elizabeth-line' },
      { title: 'TfL Piccadilly Line', url: '/rolling-stock/tfl/piccadilly-line', new: true },
      { title: 'TfL Docklands Light Railway', url: '/rolling-stock/tfl/dlr', new: true },
      { title: 'Avanti West Coast Pendolino', url: '/rolling-stock/avanti-west-coast-pendolino' },
      { title: 'WMR & LNR Class 172', url: '/rolling-stock/wmt-class-172' },
      { title: 'WMR Class 323', url: '/rolling-stock/wmt-class-323' },
      { title: 'Merseyrail Class 777', url: '/rolling-stock/merseyrail-class-777', new: true },
      { title: 'Southeastern Class 395', url: '/rolling-stock/se-class-395', beta: true },
    ],
  },
  {
    groupTitle: 'Stations',
    systems: [
      { title: 'Amey — Phil Sayer', url: '/stations/amey-phil-sayer' },
      { title: 'Amey — Celia Drummond', url: '/stations/amey-celia-drummond' },
      { title: 'ScotRail', url: '/stations/scotrail' },
    ],
  },
  {
    groupTitle: 'International',
    systems: [{ title: 'Banedanmark (Denmark)', url: '/international/banedanmark', flag: DkFlag, country: 'Denmark', new: true }],
  },
]

export default function IndexPage() {
  return (
    <Layout description="Generate station and on-train announcements for the UK rail network using real audio recordings. Covers rolling stock from Avanti, First Great Western, LNER, Merseyrail, Northern, Thameslink, TfL, Transport for Wales, and West Midlands Trains, plus station systems from Amey/KeTech and ScotRail.">
      <SavedAnnouncementLoader />

      <header>
        <h1
          css={{
            fontSize: '2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <img
            alt=""
            role="presentation"
            css={{
              height: 64,
              width: 64,
              marginRight: 16,
              marginTop: -3,
            }}
            src={RailSymbol}
          />
          <span>Rail announcements</span>
        </h1>
      </header>

      <NavBar />

      <main>
        <aside
          css={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'center',
            padding: 24,
            background: 'hsl(204 50% 85% / 1)',
            gap: 16,
            marginTop: 32,
            [Breakpoints.upTo.tablet]: {
              flexDirection: 'column',
              justifyContent: 'center',
            },
          }}
        >
          Listen to real-time train announcements for almost any UK station
          <Link className="button" href="/amey-live-train-announcements">
            <span className="buttonLabel">
              <MegaphoneIcon />
              Yes please!
            </span>
          </Link>
        </aside>

        <div css={{ maxWidth: 800, margin: '64px auto' }}>
          <h2 css={{ margin: '32px 12px', fontSize: '1.25em' }}>Select a system</h2>

          {Systems.map(group => (
            <Fragment key={group.groupTitle}>
              <h3 css={{ margin: '24px 12px' }}>{group.groupTitle}</h3>

              <ul css={{ padding: 0, margin: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
                {group.systems.map(system => (
                  <li key={system.url}>
                    <CardLink
                      to={system.url}
                      title={
                        <>
                          {(system as any).new && <Badge background="hsl(204 50% 85% / 1)">New!</Badge>}
                          {(system as any).beta && <Badge background="hsl(36 80% 85% / 1)">Beta</Badge>}
                          {(system as any).flag && (
                            <img
                              src={(system as any).flag}
                              alt={`${(system as any).country} flag`}
                              width={22}
                              height={22}
                              css={{ verticalAlign: '-4px', marginRight: 8, borderRadius: 3 }}
                            />
                          )}
                          {system.title}
                        </>
                      }
                    />
                  </li>
                ))}
              </ul>
            </Fragment>
          ))}
        </div>
      </main>

      <Disclaimers
        customDisclaimers={[
          <p key="atos">
            Files relating to the Atos Worldline system have been removed from this site. <Link href="/atos-worldline">Learn more</Link>
          </p>,
        ]}
      />
    </Layout>
  )
}
