import { useState } from 'react'
import CircleCheckButtonIcon from '@/icons/CircleCheckButtonIcon'
import MainButton from '@/shared/components/MainButton'
import { useNavigate } from 'react-router-dom'
import HomeTutorial from './HomeTutorial'
import { getProfile } from '@/shared/api/user'

const tutorialKey = (userId: number) => `tutorial_home_done_${userId}`

export default function OnboardingComplete() {
  const navigate = useNavigate()
  const [destination, setDestination] = useState<'/goal' | '/home' | null>(null)
  const [userId, setUserId] = useState<number | null>(null)

  const handleButton = async (dest: '/goal' | '/home') => {
    try {
      const accessToken = localStorage.getItem('accessToken') ?? ''
      const res = await getProfile(accessToken)
      if (res.success && res.data) {
        const id = res.data.userId
        if (localStorage.getItem(tutorialKey(id))) {
          navigate(dest)
          return
        }
        setUserId(id)
      }
    } catch {
      // 프로필 조회 실패 시 튜토리얼 없이 이동
      navigate(dest)
      return
    }
    setDestination(dest)
  }

  const handleTutorialDone = () => {
    if (userId) localStorage.setItem(tutorialKey(userId), '1')
    if (destination) navigate(destination)
  }

  return (
    <>
      <div className="flex flex-col items-center justify-center px-5 min-h-[calc(100vh-230px)]">
        <CircleCheckButtonIcon width={72} height={72} color="#579DEC" />
        <div className="text-2xl font-bold text-center">
          투두리스트 추가가 완료되었어요!
        </div>
        <div className="text-sm font-medium text-bluegray-normal text-center">
          홈에서 투두리스트를 확인해보세요.
        </div>
      </div>

      <div className="fixed left-0 bottom-10 w-full flex gap-2 px-5">
        <MainButton
          onClick={() => handleButton('/goal')}
          option="secondary"
          title="목표 화면으로"
        />
        <MainButton
          onClick={() => handleButton('/home')}
          option="primary"
          title="홈으로"
        />
      </div>

      {destination && <HomeTutorial onDone={handleTutorialDone} />}
    </>
  )
}
