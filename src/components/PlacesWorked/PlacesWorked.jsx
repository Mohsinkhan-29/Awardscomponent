import React from 'react'

const PlacesWorked = () => {
    return (
        <div class="w-full py-16 bg-gray-100 overflow-hidden">
            <h2 class="text-center text-4xl font-semibold text-gray-500 mb-12">
                Places I have worked
            </h2>

            <div class="relative w-full overflow-hidden">

                <div class="flex gap-20 animate-scroll whitespace-nowrap">

                    <img src="/logos/ash.svg" class="h-16" />
                    <img src="/logos/ogilvy.svg" class="h-16" />
                    <img src="/logos/bbdo.svg" class="h-16" />
                    <img src="/logos/aagency.svg" class="h-16" />

                    {/* <!-- duplicated for seamless loop --> */}
                    <img src="/logos/ash.svg" class="h-16" />
                    <img src="/logos/ogilvy.svg" class="h-16" />
                    <img src="/logos/bbdo.svg" class="h-16" />
                    <img src="/logos/aagency.svg" class="h-16" />

                </div>

            </div>
        </div>
    )
}

export default PlacesWorked